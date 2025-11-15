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
    const { email, password, dni, nombre_completo, fecha_nacimiento } = body;

    if (!email || !password || !dni || !nombre_completo || !fecha_nacimiento) {
      return new Response(JSON.stringify({ error: 'Missing required fields: email, password, dni, nombre_completo, fecha_nacimiento' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    // Validate DNI format (8 digits)
    if (!/^\d{8}$/.test(dni)) {
      return new Response(JSON.stringify({ error: 'DNI must be 8 digits' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    // Create auth user with anon key
    const { data: authData, error: authErr } = await supabase.auth.signUp({ email, password });
    if (authErr) {
      const statusCode = authErr.message?.includes('already registered') ? 409 : 500;
      return new Response(JSON.stringify({ error: authErr.message }), { status: statusCode, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    if (!authData?.user?.id) {
      return new Response(JSON.stringify({ error: 'Failed to create user' }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    // Create profile with service role
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);

    const { error: profErr } = await supabaseAdmin.from('profiles').insert([{
      id: authData.user.id,
      dni,
      nombre_completo,
      fecha_nacimiento,
      created_at: new Date().toISOString(),
    }]);

    if (profErr) {
      console.error('Profile creation error:', profErr);
      return new Response(JSON.stringify({ error: 'Failed to create profile: ' + profErr.message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    return new Response(JSON.stringify({ user: { id: authData.user.id, email: authData.user.email }, message: 'Registration successful' }), { status: 201, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (err) {
    console.error('register-user error', err);
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'Unknown error' }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});
