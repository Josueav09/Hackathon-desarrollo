export type CandidatureType =
  | 'diputados'
  | 'senadores-nacional'
  | 'senadores-regional'
  | 'parlamento-andino';

export type Sector =
  | 'economia'
  | 'salud'
  | 'educacion'
  | 'seguridad'
  | 'transporte'
  | 'medio-ambiente'
  | 'justicia'
  | 'agricultura'
  | 'vivienda'
  | 'tecnologia';

export interface User {
  id: string;
  dni?: string;
  nombre_completo?: string;
  fecha_nacimiento?: string;
}

export interface Propuesta {
  id: string;
  sector: Sector | string;
  texto: string;
  texto_simplificado?: string | null;
  impacto_esperado?: string | null;
  ejemplo_real?: string | null;
  fuente?: string | null;
  partido_id?: string | null;
  candidato_id?: string | null;
  tipo_candidatura: string;
  visible?: boolean;
  created_at?: string;
}

export interface Evaluacion {
  id?: string;
  usuario_id: string;
  propuesta_id: string;
  tipo: 'like' | 'dislike' | 'skip';
  created_at?: string;
}

export interface Candidate {
  id: string;
  nombre: string;
  foto_url?: string | null;
  partido?: string;
  tipo_candidatura?: string;
}

export interface MatchElectoral {
  candidato: Candidate;
  partido?: { id?: string; nombre?: string };
  porcentaje: number;
  likesCount: number;
  sectoresComunes: string[];
}
export type CandidatureType = 
  | 'diputados' 
  | 'senadores-nacional' 
  | 'senadores-regional' 
  | 'parlamento-andino';

export type Sector = 
  | 'economia' 
  | 'salud' 
  | 'educacion' 
  | 'seguridad' 
  | 'transporte' 
  | 'medio-ambiente' 
  | 'justicia' 
  | 'agricultura' 
  | 'vivienda' 
  | 'tecnologia';

export interface User {
  dni: string;
  nombre: string;
  fechaNacimiento: string;
  temasInteres: Sector[];
  tipoCandidatura?: CandidatureType;
  tutorialCompletado: boolean;
}

export interface Propuesta {
  id: string;
  sector: Sector;
  texto: string;
  textoSimplificado: string;
  impactoEsperado: string;
  ejemploReal: string;
  fuente: string;
  partidoId: string;
  candidatoId: string;
  tipoCandidatura: CandidatureType;
}

export interface Partido {
  id: string;
  nombre: string;
  logo: string;
  color: string;
}

export interface Candidato {
  id: string;
  nombre: string;
  foto: string;
  partidoId: string;
  tipoCandidatura: CandidatureType;
  sectores: Sector[];
}

export interface Evaluacion {
  usuarioDni: string;
  propuestaId: string;
  tipo: 'like' | 'dislike';
  timestamp: number;
  tipoCandidatura: CandidatureType;
  sector: Sector;
}

export interface MatchElectoral {
  candidato: Candidato;
  partido: Partido;
  porcentaje: number;
  likesCount: number;
  sectoresComunes: Sector[];
}
