import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

  try {
    const body = await req.json();
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    if (!supabaseUrl || !supabaseServiceKey) {
      return new Response(JSON.stringify({ error: 'Server configuration error' }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 });
    }
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { sector, texto, texto_simplificado, impacto_esperado, ejemplo_real, fuente, partido_id, candidato_id, tipo_candidatura, visible } = body;

    if (!sector || !texto || !tipo_candidatura) {
      return new Response(JSON.stringify({ error: 'Campos requeridos: sector, texto, tipo_candidatura' }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 });
    }

    const { data, error } = await supabase
      .from('propuestas')
      .insert([{ 
        sector, 
        texto, 
        texto_simplificado, 
        impacto_esperado, 
        ejemplo_real, 
        fuente, 
        partido_id, 
        candidato_id, 
        tipo_candidatura, 
        visible: visible ?? true,
        created_at: new Date().toISOString()
      }])
      .select()
      .single();

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 });
    }

    return new Response(JSON.stringify({ propuesta: data }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 201 });
  } catch (err) {
    console.error('create-propuesta error', err);
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'Error desconocido' }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 });
  }
});
