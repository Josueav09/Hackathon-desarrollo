-- Migration: Agregar campo admin a profiles
ALTER TABLE public.profiles
ADD COLUMN is_admin BOOLEAN DEFAULT FALSE,
ADD COLUMN role VARCHAR(50) DEFAULT 'user' CHECK (role IN ('user', 'admin', 'moderator'));

-- Crear índice para búsquedas de admin
CREATE INDEX IF NOT EXISTS idx_profiles_is_admin ON public.profiles(is_admin);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
