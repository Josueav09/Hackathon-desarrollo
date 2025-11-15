import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    const body = await req.json();
    const { email, password, dni } = body;

    // Support both email and DNI login
    const loginEmail = email || dni ? `${dni}@political-match.local` : null;
    if (!loginEmail || !password) {
      return new Response(JSON.stringify({ error: 'Missing email/DNI or password' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email: loginEmail, password });

    if (error) {
      const statusCode = error.message?.includes('Invalid') ? 401 : 500;
      return new Response(JSON.stringify({ error: error.message || 'Login failed' }), { status: statusCode, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    if (!data.session) {
      return new Response(JSON.stringify({ error: 'No session generated' }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    return new Response(JSON.stringify({ session: data.session, user: { id: data.user.id, email: data.user.email } }), { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (err) {
    console.error('login-user error', err);
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'Unknown error' }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});
