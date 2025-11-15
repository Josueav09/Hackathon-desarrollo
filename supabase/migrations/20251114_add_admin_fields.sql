-- Migration: Add admin fields and simplify language fields to profiles and propuestas
-- Date: 2025-11-14

-- 1. ADD FIELDS TO PROFILES TABLE
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS is_admin BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS role VARCHAR(50) DEFAULT 'user',
ADD COLUMN IF NOT EXISTS tutorial_completado BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS temas_interes TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN IF NOT EXISTS tipo_candidatura VARCHAR(50),
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP;

-- 2. ADD FIELDS TO PROPUESTAS TABLE (if they don't exist)
ALTER TABLE public.propuestas
ADD COLUMN IF NOT EXISTS texto_simplificado TEXT,
ADD COLUMN IF NOT EXISTS impacto_esperado TEXT,
ADD COLUMN IF NOT EXISTS ejemplo_real TEXT,
ADD COLUMN IF NOT EXISTS fuente TEXT,
ADD COLUMN IF NOT EXISTS visible BOOLEAN DEFAULT TRUE,
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP;

-- 3. ENSURE CANDIDATOS TABLE HAS NECESSARY FIELDS
ALTER TABLE public.candidatos
ADD COLUMN IF NOT EXISTS foto_url VARCHAR(255),
ADD COLUMN IF NOT EXISTS partido_id VARCHAR(50),
ADD COLUMN IF NOT EXISTS biografia TEXT,
ADD COLUMN IF NOT EXISTS numero_plancha VARCHAR(50),
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP;

-- 4. CREATE PARTIDOS TABLE IF NOT EXISTS
CREATE TABLE IF NOT EXISTS public.partidos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre VARCHAR(255) NOT NULL,
  logo_url VARCHAR(255),
  ideologia VARCHAR(100),
  historia TEXT,
  principios TEXT,
  fundacion_year INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. CREATE EVALUACIONES TABLE IF NOT EXISTS (should already exist)
CREATE TABLE IF NOT EXISTS public.evaluaciones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  propuesta_id UUID NOT NULL REFERENCES public.propuestas(id) ON DELETE CASCADE,
  tipo VARCHAR(50) NOT NULL, -- 'like', 'dislike', 'skip'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(usuario_id, propuesta_id)
);

-- 6. CREATE ADMINS TABLE FOR AUDIT
CREATE TABLE IF NOT EXISTS public.admin_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID NOT NULL REFERENCES auth.users(id),
  accion VARCHAR(100) NOT NULL,
  tabla_afectada VARCHAR(100),
  registro_id UUID,
  cambios JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. CREATE FUNCTION TO UPDATE updated_at AUTOMATICALLY
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 8. CREATE TRIGGERS FOR updated_at
DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_propuestas_updated_at ON public.propuestas;
CREATE TRIGGER update_propuestas_updated_at BEFORE UPDATE ON public.propuestas
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_candidatos_updated_at ON public.candidatos;
CREATE TRIGGER update_candidatos_updated_at BEFORE UPDATE ON public.candidatos
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_partidos_updated_at ON public.partidos;
CREATE TRIGGER update_partidos_updated_at BEFORE UPDATE ON public.partidos
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 9. INDEXES FOR PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_profiles_is_admin ON public.profiles(is_admin);
CREATE INDEX IF NOT EXISTS idx_propuestas_visible ON public.propuestas(visible);
CREATE INDEX IF NOT EXISTS idx_propuestas_tipo ON public.propuestas(tipo_candidatura);
CREATE INDEX IF NOT EXISTS idx_evaluaciones_usuario ON public.evaluaciones(usuario_id);
CREATE INDEX IF NOT EXISTS idx_evaluaciones_propuesta ON public.evaluaciones(propuesta_id);
CREATE INDEX IF NOT EXISTS idx_candidatos_partido ON public.candidatos(partido_id);

-- 10. UPDATE RLS POLICIES FOR ADMIN ACCESS
-- Allow admins to see everything
ALTER TABLE public.propuestas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.candidatos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.evaluaciones ENABLE ROW LEVEL SECURITY;

-- Policy for propuestas
DROP POLICY IF EXISTS "users_read_propuestas" ON public.propuestas;
CREATE POLICY "users_read_propuestas" ON public.propuestas
  FOR SELECT USING (visible = TRUE OR auth.uid() IN (
    SELECT id FROM public.profiles WHERE is_admin = TRUE
  ));

DROP POLICY IF EXISTS "admins_manage_propuestas" ON public.propuestas;
CREATE POLICY "admins_manage_propuestas" ON public.propuestas
  FOR ALL USING (auth.uid() IN (
    SELECT id FROM public.profiles WHERE is_admin = TRUE
  ));

-- Policy for evaluaciones
DROP POLICY IF EXISTS "users_manage_evaluaciones" ON public.evaluaciones;
CREATE POLICY "users_manage_evaluaciones" ON public.evaluaciones
  FOR ALL USING (usuario_id = auth.uid());

-- 11. GRANT PERMISSIONS
GRANT SELECT ON public.propuestas TO authenticated;
GRANT SELECT ON public.candidatos TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.evaluaciones TO authenticated;
GRANT ALL ON public.profiles TO authenticated;
