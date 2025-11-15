import { createContext, useContext, useState, useCallback } from 'react';
import type { CandidatureType, Sector, Evaluacion, MatchElectoral } from '@/types';

interface AppState {
  // User
  usuarioId: string | null;
  tipoCandidatura: CandidatureType | null;
  temasInteres: Sector[];
  tutorialCompletado: boolean;

  // Evaluation
  evaluacionesLocales: Evaluacion[];
  propuestaActual: string | null;
  progresoEvaluacion: {
    actual: number;
    total: number;
  };

  // Results
  resultadosMatch: MatchElectoral[];
  ultimaActualizacion: string | null;

  // UI State
  loading: boolean;
  error: string | null;
}

interface AppContextType extends AppState {
  // User actions
  setUsuarioId: (id: string | null) => void;
  setTipoCandidatura: (tipo: CandidatureType) => void;
  setTemasInteres: (temas: Sector[]) => void;
  setTutorialCompletado: (completado: boolean) => void;

  // Evaluation actions
  addEvaluacion: (evaluacion: Evaluacion) => void;
  removeUltimaEvaluacion: () => Evaluacion | null;
  setPropuestaActual: (id: string | null) => void;
  setProgresoEvaluacion: (actual: number, total: number) => void;

  // Results actions
  setResultadosMatch: (resultados: MatchElectoral[]) => void;

  // UI actions
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  // Reset
  resetState: () => void;
  clearEvaluaciones: () => void;
}

const initialState: AppState = {
  usuarioId: null,
  tipoCandidatura: null,
  temasInteres: [],
  tutorialCompletado: false,
  evaluacionesLocales: [],
  propuestaActual: null,
  progresoEvaluacion: { actual: 0, total: 0 },
  resultadosMatch: [],
  ultimaActualizacion: null,
  loading: false,
  error: null,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, setState] = useState<AppState>(initialState);

  const setUsuarioId = useCallback((id: string | null) => {
    setState(prev => ({ ...prev, usuarioId: id }));
  }, []);

  const setTipoCandidatura = useCallback((tipo: CandidatureType) => {
    setState(prev => ({ ...prev, tipoCandidatura: tipo }));
  }, []);

  const setTemasInteres = useCallback((temas: Sector[]) => {
    setState(prev => ({ ...prev, temasInteres: temas }));
  }, []);

  const setTutorialCompletado = useCallback((completado: boolean) => {
    setState(prev => ({ ...prev, tutorialCompletado: completado }));
  }, []);

  const addEvaluacion = useCallback((evaluacion: Evaluacion) => {
    setState(prev => ({
      ...prev,
      evaluacionesLocales: [...prev.evaluacionesLocales, evaluacion]
    }));
  }, []);

  const removeUltimaEvaluacion = useCallback((): Evaluacion | null => {
    let removedEval: Evaluacion | null = null;
    setState(prev => {
      if (prev.evaluacionesLocales.length > 0) {
        const evaluaciones = [...prev.evaluacionesLocales];
        removedEval = evaluaciones.pop() || null;
        return { ...prev, evaluacionesLocales: evaluaciones };
      }
      return prev;
    });
    return removedEval;
  }, []);

  const setPropuestaActual = useCallback((id: string | null) => {
    setState(prev => ({ ...prev, propuestaActual: id }));
  }, []);

  const setProgresoEvaluacion = useCallback((actual: number, total: number) => {
    setState(prev => ({
      ...prev,
      progresoEvaluacion: { actual, total }
    }));
  }, []);

  const setResultadosMatch = useCallback((resultados: MatchElectoral[]) => {
    setState(prev => ({
      ...prev,
      resultadosMatch: resultados,
      ultimaActualizacion: new Date().toISOString()
    }));
  }, []);

  const setLoading = useCallback((loading: boolean) => {
    setState(prev => ({ ...prev, loading }));
  }, []);

  const setError = useCallback((error: string | null) => {
    setState(prev => ({ ...prev, error }));
  }, []);

  const resetState = useCallback(() => {
    setState(initialState);
  }, []);

  const clearEvaluaciones = useCallback(() => {
    setState(prev => ({
      ...prev,
      evaluacionesLocales: [],
      progresoEvaluacion: { actual: 0, total: 0 },
      propuestaActual: null
    }));
  }, []);

  const value: AppContextType = {
    ...state,
    setUsuarioId,
    setTipoCandidatura,
    setTemasInteres,
    setTutorialCompletado,
    addEvaluacion,
    removeUltimaEvaluacion,
    setPropuestaActual,
    setProgresoEvaluacion,
    setResultadosMatch,
    setLoading,
    setError,
    resetState,
    clearEvaluaciones,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppStore = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppStore must be used within AppProvider');
  }
  return context;
};

// Persistence utilities
export const saveAppState = (state: AppState) => {
  try {
    localStorage.setItem('app-state', JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save app state:', err);
  }
};

export const loadAppState = (): AppState | null => {
  try {
    const stored = localStorage.getItem('app-state');
    return stored ? JSON.parse(stored) : null;
  } catch (err) {
    console.error('Failed to load app state:', err);
    return null;
  }
};
