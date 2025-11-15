-- SCRIPT DE SETUP PARA SUPABASE - political-match
-- Ejecuta este script después de aplicar todas las migraciones

-- 1. VERIFICAR ESTRUCTURA DE TABLAS
-- Uncomment y ejecuta línea por línea para verificar:
-- SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';
-- SELECT column_name, data_type FROM information_schema.columns WHERE table_name='profiles';
-- SELECT column_name, data_type FROM information_schema.columns WHERE table_name='propuestas';
-- SELECT column_name, data_type FROM information_schema.columns WHERE table_name='evaluaciones';

-- 2. CREAR USUARIO ADMIN (reemplaza con datos reales)
-- Primero: registra usuario normal vía app
-- Luego: ejecuta esto con su ID de auth.users

-- Ejemplo (reemplaza el UUID con el ID real del usuario):
-- UPDATE public.profiles 
-- SET is_admin = true, role = 'admin' 
-- WHERE id = '00000000-0000-0000-0000-000000000000';  -- Reemplaza con UUID real

-- 3. VERIFICAR ADMIN SETUP
-- SELECT id, dni, nombre_completo, is_admin, role FROM public.profiles WHERE is_admin = true;

-- 4. VERIFICAR RLS POLICIES
-- SELECT * FROM pg_policies WHERE tablename IN ('profiles', 'propuestas', 'evaluaciones');

-- 5. TEST RLS (como usuario autenticado)
-- SELECT * FROM public.propuestas LIMIT 1;
-- SELECT * FROM public.evaluaciones LIMIT 1;

-- 6. HABILITAR EXTENSIONES NECESARIAS (si no están ya)
-- CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
-- CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 7. CREAR TRIGGER PARA updated_at EN PROFILES (si no existe)
-- CREATE OR REPLACE FUNCTION update_updated_at_column()
-- RETURNS TRIGGER AS $$
-- BEGIN
--   NEW.updated_at = CURRENT_TIMESTAMP;
--   RETURN NEW;
-- END;
-- $$ language 'plpgsql';

-- CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
--   FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- NOTAS IMPORTANTES:
-- - Todas las Edge Functions usan SUPABASE_SERVICE_ROLE_KEY para operaciones privilegiadas
-- - Los endpoints públicos (search-candidatos, compute-ranking) NO requieren autenticación
-- - Los endpoints admin (list-propuestas, edit-propuesta) verifican profiles.role / profiles.is_admin
-- - Los endpoints de usuario (register-evaluacion, get-evaluaciones-by-user) usan auth.uid()
