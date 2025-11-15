import { supabase } from '@/integrations/supabase/client';
import type { MatchElectoral } from '@/types';

// calculateMatches: consulta la BD (tabla evaluaciones + propuestas + candidatos)
export const calculateMatches = async (usuario_id: string, tipoCandidatura: string): Promise<MatchElectoral[]> => {
  // Obtener evaluaciones del usuario y las propuestas correspondientes
  const { data: evals, error: evalErr } = await supabase
    .from('evaluaciones')
    .select('*, propuestas:propuesta_id(id, candidato_id, sector, tipo_candidatura)')
    .eq('usuario_id', usuario_id)
    .eq('tipo', 'like');

  if (evalErr) {
    console.error('Error fetching evaluations', evalErr);
    return [];
  }

  const likes = (evals || []).filter((e: any) => e.propuestas && e.propuestas.tipo_candidatura === tipoCandidatura);
  const totalLikes = likes.length;
  if (totalLikes === 0) return [];

  const likesPorCandidato: Record<string, number> = {};
  const sectoresPorCandidato: Record<string, Set<string>> = {};

  likes.forEach((l: any) => {
    const propuesta = l.propuestas;
    if (!propuesta) return;
    const candidatoId = propuesta.candidato_id;
    likesPorCandidato[candidatoId] = (likesPorCandidato[candidatoId] || 0) + 1;
    if (!sectoresPorCandidato[candidatoId]) sectoresPorCandidato[candidatoId] = new Set();
    sectoresPorCandidato[candidatoId].add(propuesta.sector);
  });

  // Obtener datos de candidatos y partidos para los candidatos con likes
  const candidatoIds = Object.keys(likesPorCandidato);
  if (!candidatoIds.length) return [];

  const { data: candidatosData } = await supabase.from('candidatos').select('*').in('id', candidatoIds);
  const matches = candidatoIds.map((cId) => {
    const candidato = (candidatosData || []).find((c: any) => c.id === cId) || { id: cId, nombre: 'Desconocido', foto_url: null };
    const partido = { id: candidato.partido, nombre: candidato.partido };
    const likesCount = likesPorCandidato[cId];
    const porcentaje = Math.round((likesCount / totalLikes) * 100);
    const sectoresComunes = Array.from(sectoresPorCandidato[cId] || []);

    return {
      candidato: {
        id: candidato.id,
        nombre: candidato.nombre,
        foto_url: candidato.foto_url,
        partido: candidato.partido,
        tipo_candidatura: candidato.tipo_candidatura,
      },
      partido: partido,
      porcentaje,
      likesCount,
      sectoresComunes,
    } as MatchElectoral;
  });

  // Orden descendente por porcentaje
  return matches.sort((a, b) => b.porcentaje - a.porcentaje);
};
