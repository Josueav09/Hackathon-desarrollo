import { User, Evaluacion } from '@/types';

const STORAGE_KEYS = {
  USER: 'electoral_user',
  EVALUACIONES: 'electoral_evaluaciones',
  OUTbox: 'electoral_outbox',
  TUTORIAL_COMPLETED: 'electoral_tutorial',
};

export const storage = {
  // Usuario
  getUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  },
  
  setUser: (user: User) => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },
  
  clearUser: () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
  },
  
  // Evaluaciones
  getEvaluaciones: (): Evaluacion[] => {
    const data = localStorage.getItem(STORAGE_KEYS.EVALUACIONES);
    return data ? JSON.parse(data) : [];
  },
  
  addEvaluacion: (evaluacion: Evaluacion) => {
    const evaluaciones = storage.getEvaluaciones();
    evaluaciones.push(evaluacion);
    localStorage.setItem(STORAGE_KEYS.EVALUACIONES, JSON.stringify(evaluaciones));

    // Also add to outbox for syncing with backend
    const outbox = storage.getOutbox();
    outbox.push({ ...evaluacion, _id: `${evaluacion.usuarioDni}_${evaluacion.propuestaId}_${evaluacion.timestamp}` });
    localStorage.setItem(STORAGE_KEYS.OUTbox, JSON.stringify(outbox));
  },
  
  removeLastEvaluacion: (): Evaluacion | null => {
    const evaluaciones = storage.getEvaluaciones();
    const last = evaluaciones.pop();
    if (last) {
      localStorage.setItem(STORAGE_KEYS.EVALUACIONES, JSON.stringify(evaluaciones));
    }
    return last || null;
  },

  // Outbox handling for offline sync
  getOutbox: (): Array<Record<string, any>> => {
    const data = localStorage.getItem(STORAGE_KEYS.OUTbox);
    return data ? JSON.parse(data) : [];
  },

  removeFromOutbox: (id: string) => {
    const outbox = storage.getOutbox();
    const filtered = outbox.filter((o) => o._id !== id);
    localStorage.setItem(STORAGE_KEYS.OUTbox, JSON.stringify(filtered));
  },
  
  getEvaluacionesByTipo: (tipoCandidatura: string): Evaluacion[] => {
    const evaluaciones = storage.getEvaluaciones();
    return evaluaciones.filter(e => e.tipoCandidatura === tipoCandidatura);
  },
  
  clearEvaluaciones: () => {
    localStorage.removeItem(STORAGE_KEYS.EVALUACIONES);
  },
  
  // Tutorial
  getTutorialCompleted: (): boolean => {
    return localStorage.getItem(STORAGE_KEYS.TUTORIAL_COMPLETED) === 'true';
  },
  
  setTutorialCompleted: (completed: boolean) => {
    localStorage.setItem(STORAGE_KEYS.TUTORIAL_COMPLETED, completed.toString());
  },
};
