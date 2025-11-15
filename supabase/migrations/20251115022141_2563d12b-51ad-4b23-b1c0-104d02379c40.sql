
-- Crear tabla de perfiles de usuarios
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  dni VARCHAR(8) NOT NULL UNIQUE,
  nombre_completo VARCHAR(255) NOT NULL,
  fecha_nacimiento DATE NOT NULL,
  lugar_votacion VARCHAR(255),
  es_miembro_mesa BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear tipo enum para categorías de candidatos
CREATE TYPE tipo_candidatura AS ENUM (
  'presidente',
  'diputados',
  'senadores_nacional',
  'senadores_regional',
  'parlamento_andino'
);

-- Crear tipo enum para orientación política
CREATE TYPE orientacion_politica AS ENUM ('izquierda', 'derecha', 'centro');

-- Crear tabla de candidatos
CREATE TABLE public.candidatos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre VARCHAR(255) NOT NULL,
  foto_url TEXT,
  partido VARCHAR(255) NOT NULL,
  edad INTEGER NOT NULL,
  orientacion_politica orientacion_politica NOT NULL,
  tipo_candidatura tipo_candidatura NOT NULL,
  antecedentes_partido TEXT,
  propuestas_2026 TEXT,
  antecedentes_penales TEXT,
  proyectos TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear tabla de noticias de candidatos
CREATE TABLE public.candidato_noticias (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  candidato_id UUID REFERENCES public.candidatos(id) ON DELETE CASCADE,
  titulo VARCHAR(500) NOT NULL,
  url TEXT NOT NULL,
  fecha DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear tipo enum para tipo de interacción
CREATE TYPE tipo_interaccion AS ENUM ('like', 'dislike', 'skip');

-- Crear tabla de interacciones usuario-candidato
CREATE TABLE public.interacciones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  candidato_id UUID REFERENCES public.candidatos(id) ON DELETE CASCADE,
  tipo tipo_interaccion NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(usuario_id, candidato_id)
);

-- Habilitar RLS en todas las tablas
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.candidatos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.candidato_noticias ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.interacciones ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para profiles (usuarios pueden ver y editar solo su perfil)
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Políticas RLS para candidatos (todos pueden ver)
CREATE POLICY "Anyone can view candidates"
  ON public.candidatos FOR SELECT
  TO authenticated
  USING (true);

-- Políticas RLS para noticias de candidatos (todos pueden ver)
CREATE POLICY "Anyone can view candidate news"
  ON public.candidato_noticias FOR SELECT
  TO authenticated
  USING (true);

-- Políticas RLS para interacciones (usuarios solo pueden ver y crear sus propias interacciones)
CREATE POLICY "Users can view own interactions"
  ON public.interacciones FOR SELECT
  USING (auth.uid() = usuario_id);

CREATE POLICY "Users can insert own interactions"
  ON public.interacciones FOR INSERT
  WITH CHECK (auth.uid() = usuario_id);

CREATE POLICY "Users can update own interactions"
  ON public.interacciones FOR UPDATE
  USING (auth.uid() = usuario_id);

-- Trigger para actualizar updated_at en profiles
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Función para crear perfil automáticamente al registrarse
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, dni, nombre_completo, fecha_nacimiento)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'dni',
    NEW.raw_user_meta_data->>'nombre_completo',
    (NEW.raw_user_meta_data->>'fecha_nacimiento')::DATE
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para crear perfil al registrar usuario
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Insertar candidatos de ejemplo
INSERT INTO public.candidatos (nombre, foto_url, partido, edad, orientacion_politica, tipo_candidatura, antecedentes_partido, propuestas_2026, antecedentes_penales, proyectos) VALUES
('María González', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400', 'Partido Progreso', 45, 'izquierda', 'presidente', 'Fundado en 2010, enfocado en políticas sociales y educación', 'Reforma educativa universal, salud gratuita, energías renovables', 'Sin antecedentes', 'Proyecto de Ley de Educación Digital, Reforma del Sistema de Salud'),
('Carlos Mendoza', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400', 'Alianza Nacional', 52, 'derecha', 'presidente', 'Partido tradicional con 40 años de historia', 'Reducción de impuestos, seguridad ciudadana, inversión privada', 'Sin antecedentes', 'Ley de Simplificación Tributaria, Modernización Policial'),
('Ana Rodríguez', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400', 'Frente Democrático', 38, 'centro', 'diputados', 'Movimiento ciudadano independiente', 'Transparencia gubernamental, digitalización del Estado', 'Sin antecedentes', 'Portal de Transparencia Nacional, Voto Electrónico'),
('Jorge Silva', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', 'Partido Verde', 41, 'izquierda', 'senadores_nacional', 'Especialistas en medio ambiente y sostenibilidad', 'Protección de la Amazonía, agricultura orgánica', 'Sin antecedentes', 'Ley de Protección de Bosques, Incentivos para Agricultura Sostenible'),
('Patricia Torres', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400', 'Movimiento Liberal', 47, 'derecha', 'senadores_regional', 'Enfocados en desarrollo económico regional', 'Infraestructura vial, desarrollo de PYMES', 'Sin antecedentes', 'Carretera Interoceánica Regional, Fondo de Apoyo a PYMES'),
('Luis Ramírez', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400', 'Integración Andina', 43, 'centro', 'parlamento_andino', 'Especialistas en comercio internacional', 'Integración regional, comercio andino fortalecido', 'Sin antecedentes', 'Tratado de Libre Comercio Andino, Unificación Aduanera');
