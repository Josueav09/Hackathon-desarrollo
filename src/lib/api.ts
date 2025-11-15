import { supabase as supabaseClient } from '@/integrations/supabase/client';
import type { Propuesta, Evaluacion, Candidate } from '@/types';

const supabase = supabaseClient as any;

export const fetchProposals = async (opts: {
  tipoCandidatura?: string | null;
  sectores?: string[] | null;
  limit?: number;
  offset?: number;
}) => {
  const { tipoCandidatura = null, sectores = null, limit = 50, offset = 0 } = opts;

  try {
    // Use from directly to avoid type issues
    const { data, error } = await supabase.from('propuestas')
      .select('*')
      .range(offset, offset + limit - 1)
      .eq('visible', true);
    
    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error('fetchProposals error:', err);
    return [];
  }
};

export const fetchProposalById = async (id: string) => {
  try {
    const { data, error } = await supabase.from('propuestas')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    
    if (error) throw error;
    return data || null;
  } catch (err) {
    console.error('fetchProposalById error:', err);
    return null;
  }
};

export const insertEvaluation = async (payload: { usuario_id: string; propuesta_id: string; tipo: 'like' | 'dislike' | 'skip' }) => {
  try {
    const { data, error } = await supabase.from('evaluaciones')
      .insert(payload)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  } catch (err) {
    console.error('insertEvaluation error:', err);
    throw err;
  }
};

export const fetchEvaluationsByUser = async (usuario_id: string) => {
  try {
    const { data, error } = await supabase.from('evaluaciones')
      .select('*')
      .eq('usuario_id', usuario_id);
    
    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error('fetchEvaluationsByUser error:', err);
    return [];
  }
};

export const fetchCandidates = async (tipoCandidatura?: string) => {
  try {
    let q = supabase.from('candidatos').select('*');
    if (tipoCandidatura) q = q.eq('tipo_candidatura', tipoCandidatura);
    
    const { data, error } = await q;
    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error('fetchCandidates error:', err);
    return [];
  }
};

export const fetchEvaluationsForTipo = async (usuario_id: string, tipoCandidatura: string) => {
  try {
    const { data, error } = await supabase.from('evaluaciones')
      .select('*, propuestas:propuesta_id(*)')
      .eq('usuario_id', usuario_id);

    if (error) throw error;

    // Filter client-side by tipo_candidatura
    const filtered = ((data || []) as Array<Record<string, unknown>>).filter((row) => {
      const propuestas = row.propuestas as Record<string, unknown>;
      return propuestas && propuestas.tipo_candidatura === tipoCandidatura;
    });
    return filtered;
  } catch (err) {
    console.error('fetchEvaluationsForTipo error:', err);
    return [];
  }
};

// NEW: Fetch filtered proposals with auth context
export const fetchProposalsFiltered = async (opts: {
  tipoCandidatura: string;
  sectores?: string[];
  limit?: number;
  offset?: number;
  evaluated?: boolean;
}) => {
  const { tipoCandidatura, sectores = [], limit = 50, offset = 0, evaluated = false } = opts;
  
  try {
    const { data, error } = await supabase.functions.invoke('list-propuestas-filtered', {
      body: {
        tipo_candidatura: tipoCandidatura,
        sectores,
        limit,
        offset,
        evaluated
      }
    });

    if (error) throw error;
    return data.propuestas || [];
  } catch (err) {
    console.error('Error fetching filtered proposals:', err);
    throw err;
  }
};

// NEW: Undo last evaluation
export const undoLastEvaluation = async () => {
  try {
    const { data, error } = await supabase.functions.invoke('undo-evaluacion', {
      method: 'POST'
    });

    if (error) throw error;
    return data;
  } catch (err) {
    console.error('Error undoing evaluation:', err);
    throw err;
  }
};

// NEW: Get propuesta with simple language explanation
export const fetchProposalSimpleLanguage = async (propuestaId: string) => {
  try {
    const { data, error } = await supabase.functions.invoke('propuesta-simple-language', {
      body: { propuesta_id: propuestaId }
    });

    if (error) throw error;
    return data;
  } catch (err) {
    console.error('Error fetching simple language:', err);
    throw err;
  }
};

// NEW: Logout user
export const logoutUser = async () => {
  try {
    const { data, error } = await supabase.functions.invoke('logout-user', {
      method: 'POST'
    });

    if (error) throw error;
    return data;
  } catch (err) {
    console.error('Error logging out:', err);
    // Still proceed with Supabase signOut even if function fails
    await supabase.auth.signOut();
    throw err;
  }
};
