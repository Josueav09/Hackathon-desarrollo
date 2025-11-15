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
    if (userErr || !userData?.user) {
      return new Response(JSON.stringify({ error: 'Invalid token' }), { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    const user = userData.user;

    const body = await req.json();
    const { propuesta_id, tipo } = body;
    if (!propuesta_id) return new Response(JSON.stringify({ error: 'Missing propuesta_id' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    if (!['like', 'dislike', 'skip'].includes(tipo)) return new Response(JSON.stringify({ error: 'Invalid tipo: debe ser like, dislike o skip' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

    // Validate propuesta exists and is visible
    const { data: propuesta, error: propErr } = await supabase.from('propuestas').select('id, visible').eq('id', propuesta_id).maybeSingle();
    if (propErr) return new Response(JSON.stringify({ error: propErr.message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    if (!propuesta) return new Response(JSON.stringify({ error: 'Propuesta not found' }), { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    if (!propuesta.visible) return new Response(JSON.stringify({ error: 'Propuesta not available' }), { status: 410, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

    // Check if evaluation already exists (upsert behavior)
    const { data: existing, error: checkErr } = await supabase
      .from('evaluaciones')
      .select('id')
      .eq('usuario_id', user.id)
      .eq('propuesta_id', propuesta_id)
      .maybeSingle();
    
    if (checkErr && checkErr.code !== 'PGRST116') {
      return new Response(JSON.stringify({ error: checkErr.message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    // If evaluation exists, update it; otherwise insert
    if (existing) {
      const { data, error } = await supabase.from('evaluaciones').update({ tipo }).eq('id', existing.id).select().single();
      if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      return new Response(JSON.stringify({ evaluacion: data, updated: true }), { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    const { data, error } = await supabase.from('evaluaciones').insert([{ usuario_id: user.id, propuesta_id, tipo }]).select().single();
    if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

    return new Response(JSON.stringify({ evaluacion: data, updated: false }), { status: 201, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (err) {
    console.error('register-evaluacion error', err);
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'Unknown error' }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});
