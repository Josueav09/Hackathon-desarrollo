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

    // Fetch evaluations with candidate info via JOIN
    const { data: evaluaciones, error: evalErr } = await supabase
      .from('evaluaciones')
      .select('tipo, propuestas(candidato_id, candidatos(id, nombre))');
    
    if (evalErr) return new Response(JSON.stringify({ error: evalErr.message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

    // Aggregate: likes per candidato / total evaluaciones = score
    type CandidatoScore = { candidato_id: string | null; candidato_nombre: string | null; likes: number; total: number; score: number };
    const map = new Map<string, CandidatoScore>();
    
    for (const row of evaluaciones || []) {
      const candidato_id = row.propuestas?.candidatos?.id ?? null;
      const candidato_nombre = row.propuestas?.candidatos?.nombre ?? 'Desconocido';
      
      if (!candidato_id) continue;
      
      const key = candidato_id;
      const entry = map.get(key) ?? { candidato_id, candidato_nombre, likes: 0, total: 0, score: 0 };
      
      if (row.tipo === 'like') entry.likes += 1;
      entry.total += 1;
      entry.score = entry.total === 0 ? 0 : (entry.likes / entry.total) * 100; // Formula: (likes/total)*100
      
      map.set(key, entry);
    }

    const ranking = Array.from(map.values()).sort((a, b) => b.score - a.score);

    return new Response(JSON.stringify({ ranking, total_evaluaciones: evaluaciones?.length || 0 }), { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (err) {
    console.error('compute-ranking error', err);
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'Unknown error' }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});
