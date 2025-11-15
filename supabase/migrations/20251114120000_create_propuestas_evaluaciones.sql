-- Migration: crear tablas 'propuestas' y 'evaluaciones'
-- Crea una tabla de propuestas de gobierno y una tabla para registrar evaluaciones de usuarios

-- Tabla propuestas
CREATE TABLE IF NOT EXISTS public.propuestas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sector text NOT NULL,
  texto text NOT NULL,
  texto_simplificado text,
  impacto_esperado text,
  ejemplo_real text,
  fuente text,
  partido_id text,
  candidato_id uuid REFERENCES public.candidatos(id) ON DELETE SET NULL,
  tipo_candidatura public.tipo_candidatura NOT NULL,
  visible boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_propuestas_candidato_id ON public.propuestas(candidato_id);
CREATE INDEX IF NOT EXISTS idx_propuestas_tipo_candidatura ON public.propuestas(tipo_candidatura);
CREATE INDEX IF NOT EXISTS idx_propuestas_sector ON public.propuestas(sector);

-- Tabla evaluaciones (registro de likes/dislikes por propuesta)
CREATE TABLE IF NOT EXISTS public.evaluaciones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  propuesta_id uuid REFERENCES public.propuestas(id) ON DELETE CASCADE,
  tipo public.tipo_interaccion NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_evaluaciones_usuario ON public.evaluaciones(usuario_id);
CREATE INDEX IF NOT EXISTS idx_evaluaciones_propuesta ON public.evaluaciones(propuesta_id);

-- Nota: Esta migración no inserta datos de ejemplo.

-- Habilitar Row Level Security y políticas básicas
ALTER TABLE public.propuestas
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY propuestas_select_authenticated ON public.propuestas
  FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY propuestas_insert_authenticated ON public.propuestas
  FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY propuestas_update_authenticated ON public.propuestas
  FOR UPDATE
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

ALTER TABLE public.evaluaciones
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY evaluaciones_select_authenticated ON public.evaluaciones
  FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY evaluaciones_insert_owner ON public.evaluaciones
  FOR INSERT
  WITH CHECK (usuario_id = auth.uid());

CREATE POLICY evaluaciones_update_owner ON public.evaluaciones
  FOR UPDATE
  USING (usuario_id = auth.uid())
  WITH CHECK (usuario_id = auth.uid());

