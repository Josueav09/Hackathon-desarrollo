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

    // Get query parameters
    const url = new URL(req.url);
    const tipoCandidatura = url.searchParams.get('tipo_candidatura');
    const sectoresParam = url.searchParams.get('sectores');
    const limit = parseInt(url.searchParams.get('limit') || '50');
    const offset = parseInt(url.searchParams.get('offset') || '0');
    const evaluated = url.searchParams.get('evaluated') === 'true';

    if (!tipoCandidatura) {
      return new Response(
        JSON.stringify({ error: 'Missing tipo_candidatura parameter' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Parse sectores array
    const sectores = sectoresParam ? JSON.parse(sectoresParam) : [];

    // Get auth user
    const authHeader = req.headers.get('Authorization') || '';
    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: userErr } = await supabase.auth.getUser(token);

    let query = supabase
      .from('propuestas')
      .select('*, candidatos:candidato_id(id, nombre, foto_url, partido_id)')
      .eq('tipo_candidatura', tipoCandidatura)
      .eq('visible', true)
      .range(offset, offset + limit - 1)
      .order('created_at', { ascending: false });

    if (sectores && sectores.length > 0) {
      query = query.in('sector', sectores);
    }

    const { data: propuestas, error: propsErr } = await query;

    if (propsErr) {
      return new Response(
        JSON.stringify({ error: propsErr.message }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Filter out already evaluated if requested
    let filtered = propuestas || [];
    if (evaluated && user) {
      const { data: evaluations, error: evalErr } = await supabase
        .from('evaluaciones')
        .select('propuesta_id')
        .eq('usuario_id', user.id);

      if (!evalErr && evaluations) {
        const evaluatedIds = new Set(evaluations.map(e => e.propuesta_id));
        filtered = filtered.filter(p => !evaluatedIds.has(p.id));
      }
    }

    // Shuffle array to avoid bias
    filtered = filtered.sort(() => Math.random() - 0.5);

    return new Response(
      JSON.stringify({
        propuestas: filtered,
        count: filtered.length,
        total: propuestas?.length || 0
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('list-propuestas-filtered error:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
