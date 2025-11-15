export const sectoresInfo = {
  economia: { nombre: 'Economía y Empleo', icono: '💼', color: '#10B981' },
  salud: { nombre: 'Salud', icono: '🏥', color: '#EF4444' },
  educacion: { nombre: 'Educación', icono: '📚', color: '#3B82F6' },
  seguridad: { nombre: 'Seguridad Ciudadana', icono: '🛡️', color: '#8B5CF6' },
  transporte: { nombre: 'Transporte e Infraestructura', icono: '🚇', color: '#F59E0B' },
  'medio-ambiente': { nombre: 'Medio Ambiente', icono: '🌱', color: '#22C55E' },
  justicia: { nombre: 'Justicia', icono: '⚖️', color: '#6366F1' },
  agricultura: { nombre: 'Agricultura', icono: '🌾', color: '#84CC16' },
  vivienda: { nombre: 'Vivienda', icono: '🏠', color: '#EC4899' },
  tecnologia: { nombre: 'Tecnología y Digitalización', icono: '💻', color: '#06B6D4' },
} as const;

export const candidaturaInfo = {
  diputados: {
    nombre: 'Cámara de Diputados',
    descripcion: 'Representantes distritales que proponen y aprueban leyes'
  },
  'senadores-nacional': {
    nombre: 'Cámara de Senadores - Nacional',
    descripcion: 'Representantes nacionales con funciones legislativas'
  },
  'senadores-regional': {
    nombre: 'Cámara de Senadores - Regional',
    descripcion: 'Representantes regionales que defienden intereses locales'
  },
  'parlamento-andino': {
    nombre: 'Parlamento Andino',
    descripcion: 'Representantes en organismo supranacional andino'
  },
} as const;
