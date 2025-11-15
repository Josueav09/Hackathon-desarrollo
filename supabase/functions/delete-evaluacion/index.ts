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
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const authHeader = req.headers.get('authorization') || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
    if (!token) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

    const { data: userData, error: userErr } = await supabase.auth.getUser(token);
    if (userErr || !userData?.user) return new Response(JSON.stringify({ error: 'Invalid token' }), { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

    const user = userData.user;

    const body = await req.json();
    const { evaluacion_id } = body;
    if (!evaluacion_id) return new Response(JSON.stringify({ error: 'Missing evaluacion_id' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

    // Verify ownership: evaluacion must belong to current user
    const { data: eval_data, error: evalErr } = await supabase
      .from('evaluaciones')
      .select('id, usuario_id')
      .eq('id', evaluacion_id)
      .maybeSingle();
    
    if (evalErr) return new Response(JSON.stringify({ error: evalErr.message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    if (!eval_data) return new Response(JSON.stringify({ error: 'Evaluacion not found' }), { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    if (eval_data.usuario_id !== user.id) return new Response(JSON.stringify({ error: 'Forbidden' }), { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

    // Delete evaluation
    const { error: delErr } = await supabase.from('evaluaciones').delete().eq('id', evaluacion_id);
    if (delErr) return new Response(JSON.stringify({ error: delErr.message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

    return new Response(JSON.stringify({ message: 'Evaluacion deleted', evaluacion_id }), { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (err) {
    console.error('delete-evaluacion error', err);
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'Unknown error' }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});
