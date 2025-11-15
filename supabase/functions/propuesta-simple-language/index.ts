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

    // Extract propuesta_id from URL path
    const url = new URL(req.url);
    const pathParts = url.pathname.split('/');
    const propuestaId = pathParts[pathParts.length - 1];

    if (!propuestaId || propuestaId === 'simple-language') {
      return new Response(
        JSON.stringify({ error: 'Missing propuesta_id' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Fetch the propuesta
    const { data: propuesta, error: fetchErr } = await supabase
      .from('propuestas')
      .select('*')
      .eq('id', propuestaId)
      .eq('visible', true)
      .maybeSingle();

    if (fetchErr) {
      return new Response(
        JSON.stringify({ error: fetchErr.message }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (!propuesta) {
      return new Response(
        JSON.stringify({ error: 'Propuesta not found' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Return propuesta with simple language fields
    const response = {
      id: propuesta.id,
      sector: propuesta.sector,
      titulo: propuesta.texto ? propuesta.texto.substring(0, 100) : '',
      texto_completo: propuesta.texto,
      explicacion_simple: propuesta.texto_simplificado || null,
      impacto_esperado: propuesta.impacto_esperado || null,
      ejemplo_real: propuesta.ejemplo_real || null,
      fuente: propuesta.fuente || null,
      candidato: propuesta.candidato_id,
      partido: propuesta.partido_id,
      tipo_candidatura: propuesta.tipo_candidatura
    };

    return new Response(
      JSON.stringify(response),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('simple-language error:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
