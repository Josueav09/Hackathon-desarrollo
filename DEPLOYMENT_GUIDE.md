# 🚀 DEPLOYMENT GUIDE - Political Match Supabase Integration

**Fecha:** 2025-11-14  
**Versión:** 1.0 Release Candidate  
**Status:** ✅ Ready for Production Deploy

---

## 📋 Índice

1. [Pre-Deploy Checklist](#pre-deploy-checklist)
2. [Paso 1: Configurar Variables de Entorno](#paso-1-configurar-variables-de-entorno)
3. [Paso 2: Aplicar Migraciones SQL](#paso-2-aplicar-migraciones-sql)
4. [Paso 3: Deploy Edge Functions](#paso-3-deploy-edge-functions)
5. [Paso 4: Verificar Deploy](#paso-4-verificar-deploy)
6. [Paso 5: Setup Admin & Seed Data](#paso-5-setup-admin--seed-data)
7. [Troubleshooting](#troubleshooting)

---

## ✅ Pre-Deploy Checklist

- [ ] Supabase CLI instalado (`supabase --version`)
- [ ] Autenticado en Supabase (`supabase login`)
- [ ] Project URL y Keys disponibles (`echo $SUPABASE_URL`, `echo $SUPABASE_SERVICE_ROLE_KEY`)
- [ ] TypeScript checa sin errores (`npx tsc --noEmit` → Exit code 0)
- [ ] Git limpio (`git status` → working tree clean)
- [ ] Backup de BD actual realizado

---

## Paso 1: Configurar Variables de Entorno

### 1.1 Obtener Keys desde Supabase Dashboard

1. Accede a `https://app.supabase.com` → tu proyecto
2. Menú **Settings** → **API**
3. Copia:
   - `Project URL` (ej: `https://abcdef.supabase.co`)
   - `anon public` (SUPABASE_ANON_KEY)
   - `service_role` (SUPABASE_SERVICE_ROLE_KEY) ⚠️ **SECRETO**

### 1.2 Crear archivo `.env.local` (para desarrollo local)

```bash
# .env.local (NO subir a git)
VITE_SUPABASE_URL=https://abcdef.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...public_key...

# Para CLI y edge functions (solo local)
SUPABASE_URL=https://abcdef.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ...service_role_key...
```

### 1.3 Crear secrets en Supabase para Edge Functions

```bash
# Usando Supabase CLI
supabase secrets set SUPABASE_URL=https://abcdef.supabase.co --project-ref <PROJECT_REF>
supabase secrets set SUPABASE_ANON_KEY=eyJ...anon... --project-ref <PROJECT_REF>
supabase secrets set SUPABASE_SERVICE_ROLE_KEY=eyJ...service_role... --project-ref <PROJECT_REF>
```

---

## Paso 2: Aplicar Migraciones SQL

### 2.1 Opción A: Supabase CLI (Recomendado)

```bash
# Ir al directorio del proyecto
cd NuevoProyecto/political-match

# Sincronizar migraciones
supabase migration list --project-ref <PROJECT_REF>

# Aplicar todas las migraciones pendientes
supabase db push --project-ref <PROJECT_REF>
```

**Esperado:**
```
Applying migration 20251115022141_*.sql
Applying migration 20251114120000_create_propuestas_evaluaciones.sql
Applying migration 20251114120100_add_admin_to_profiles.sql
✓ Database migrations completed successfully
```

### 2.2 Opción B: Dashboard SQL Editor (Manual)

1. Dashboard Supabase → **SQL Editor**
2. Crea nueva query
3. Copia contenido de cada migración (en orden):
   - `supabase/migrations/20251115022141_*.sql` (profiles + candidatos)
   - `supabase/migrations/20251114120000_*.sql` (propuestas + evaluaciones + RLS)
   - `supabase/migrations/20251114120100_*.sql` (admin fields)
4. Ejecuta cada una
5. Verifica: ve a **Database** → Inspecciona tablas

### 2.3 Verificar Migraciones Aplicadas

```sql
-- En SQL Editor de Supabase, ejecuta:
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- Debe mostrar:
-- candidato_noticias
-- candidatos
-- evaluaciones
-- interacciones
-- profiles
-- propuestas
```

---

## Paso 3: Deploy Edge Functions

### 3.1 Verificar Edge Functions Localmente

```bash
# Lista todas las funciones
supabase functions list --project-ref <PROJECT_REF>

# Ejecuta función localmente (si tienes `supabase start` corriendo)
supabase functions serve register-user
```

### 3.2 Deploy Todas las Funciones

```bash
# Script de deploy automatizado (crea archivo `deploy.sh`)
# (Ver sección "Deploy Script" abajo)

# O deploy manual función por función:

# AUTENTICACIÓN
supabase functions deploy register-user --project-ref <PROJECT_REF>
supabase functions deploy login-user --project-ref <PROJECT_REF>
supabase functions deploy get-current-user --project-ref <PROJECT_REF>
supabase functions deploy update-profile --project-ref <PROJECT_REF>

# PROPUESTAS (Admin)
supabase functions deploy create-propuesta --project-ref <PROJECT_REF>
supabase functions deploy list-propuestas --project-ref <PROJECT_REF>
supabase functions deploy edit-propuesta --project-ref <PROJECT_REF>

# EVALUACIÓN
supabase functions deploy register-evaluacion --project-ref <PROJECT_REF>
supabase functions deploy delete-evaluacion --project-ref <PROJECT_REF>
supabase functions deploy get-evaluaciones-by-user --project-ref <PROJECT_REF>

# RANKING & BÚSQUEDA
supabase functions deploy compute-ranking --project-ref <PROJECT_REF>
supabase functions deploy search-candidatos --project-ref <PROJECT_REF>
```

### 3.3 Verificar Deploy

```bash
# Revisar logs
supabase functions list --project-ref <PROJECT_REF>

# Debe mostrar:
# compute-ranking            |    1 |           
# create-propuesta           |    1 |           
# delete-evaluacion          |    1 |           
# edit-propuesta             |    1 |           
# get-current-user           |    1 |           
# get-evaluaciones-by-user   |    1 |           
# list-propuestas            |    1 |           
# login-user                 |    1 |           
# register-evaluacion        |    1 |           
# register-user              |    1 |           
# search-candidatos          |    1 |           
# update-profile             |    1 |           
```

---

## Paso 4: Verificar Deploy

### 4.1 Test Rápido de Endpoints (PowerShell)

```powershell
# Variables
$PROJECT_URL = "https://abcdef.supabase.co"
$ANON_KEY = "eyJ...anon_key..."

# 1. REGISTRO (sin autenticación)
$registerBody = @{
    email = "test@example.com"
    password = "TestPass123!"
    dni = "12345678"
    nombre_completo = "Juan Pérez"
    fecha_nacimiento = "1990-01-15"
} | ConvertTo-Json

$registerResponse = Invoke-RestMethod `
    -Method Post `
    -Uri "$PROJECT_URL/functions/v1/register-user" `
    -Headers @{ "Authorization" = "Bearer $ANON_KEY"; "Content-Type" = "application/json" } `
    -Body $registerBody `
    -SkipHttpErrorCheck

Write-Host "Register Response:" $registerResponse

# 2. LOGIN (sin autenticación)
$loginBody = @{
    email = "test@example.com"
    password = "TestPass123!"
} | ConvertTo-Json

$loginResponse = Invoke-RestMethod `
    -Method Post `
    -Uri "$PROJECT_URL/functions/v1/login-user" `
    -Headers @{ "Authorization" = "Bearer $ANON_KEY"; "Content-Type" = "application/json" } `
    -Body $loginBody `
    -SkipHttpErrorCheck

Write-Host "Login Response:" $loginResponse
$token = $loginResponse.session.access_token

# 3. GET CURRENT USER (con token)
$userResponse = Invoke-RestMethod `
    -Method Get `
    -Uri "$PROJECT_URL/functions/v1/get-current-user" `
    -Headers @{ "Authorization" = "Bearer $token" } `
    -SkipHttpErrorCheck

Write-Host "Current User:" $userResponse

# 4. SEARCH CANDIDATOS (público, sin autenticación)
$searchBody = @{ tipo_candidatura = "presidente" } | ConvertTo-Json

$searchResponse = Invoke-RestMethod `
    -Method Post `
    -Uri "$PROJECT_URL/functions/v1/search-candidatos" `
    -Headers @{ "Content-Type" = "application/json" } `
    -Body $searchBody `
    -SkipHttpErrorCheck

Write-Host "Candidatos:" $searchResponse.candidatos.Count

# 5. COMPUTE RANKING (público, sin autenticación)
$rankingResponse = Invoke-RestMethod `
    -Method Get `
    -Uri "$PROJECT_URL/functions/v1/compute-ranking" `
    -SkipHttpErrorCheck

Write-Host "Ranking:" $rankingResponse.ranking
```

### 4.2 Verificar RLS en BD

```sql
-- En SQL Editor de Supabase

-- 1. Verificar que RLS está habilitado
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname='public' AND tablename IN ('profiles', 'propuestas', 'evaluaciones');

-- Esperado: (RLS debería ser 't' para todas)
-- tablename | rowsecurity
-- evaluaciones | t
-- profiles | t
-- propuestas | t

-- 2. Listar políticas RLS
SELECT schemaname, tablename, policyname, permissive, cmd 
FROM pg_policies 
WHERE schemaname = 'public';

-- Esperado: Al menos 10 políticas (3 por tabla x 3 tablas + más)
```

---

## Paso 5: Setup Admin & Seed Data

### 5.1 Crear Usuario Admin

```sql
-- En SQL Editor de Supabase

-- Primero: obtén el UUID de un usuario registrado
SELECT id, email FROM auth.users LIMIT 1;

-- Luego: actualiza profiles para hacerlo admin (reemplaza UUID)
UPDATE public.profiles 
SET is_admin = true, role = 'admin' 
WHERE id = '550e8400-e29b-41d4-a716-446655440000'; -- Reemplaza con UUID real

-- Verifica
SELECT id, nombre_completo, is_admin, role FROM public.profiles WHERE is_admin = true;
```

### 5.2 Seed Data: Importar Candidatos (CSV)

```sql
-- Opción A: Copiar desde CSV

-- En SQL Editor, crea una query temporal:
COPY public.candidatos (nombre, partido, edad, orientacion_politica, tipo_candidatura)
FROM STDIN WITH (FORMAT csv, HEADER);
Juan Pérez,Partido A,45,izquierda,presidente
María García,Partido B,38,derecha,diputados
-- ... más candidatos

-- Opción B: INSERT manual (desarrollo)
INSERT INTO public.candidatos 
(nombre, partido, edad, orientacion_politica, tipo_candidatura, foto_url)
VALUES 
('Juan Pérez', 'Partido A', 45, 'izquierda', 'presidente', 'https://example.com/juan.jpg'),
('María García', 'Partido B', 38, 'derecha', 'diputados', 'https://example.com/maria.jpg');
```

### 5.3 Seed Data: Importar Propuestas

```sql
-- Obtén IDs de candidatos
SELECT id, nombre FROM public.candidatos LIMIT 5;

-- Inserta propuestas (reemplaza UUIDs)
INSERT INTO public.propuestas 
(sector, texto, texto_simplificado, impacto_esperado, candidato_id, tipo_candidatura, visible)
VALUES 
('economia', 
 'Implementar un sistema de impuestos progresivos para reducir desigualdad',
 'Impuestos progresivos',
 'Reducir desigualdad económica en un 15%',
 '550e8400-e29b-41d4-a716-446655440001', -- Reemplaza con candidato_id real
 'presidente',
 true),
 -- Más propuestas...
;
```

---

## Troubleshooting

### ❌ Error: "Unauthorized" en Edge Functions

**Causa:** Token JWT inválido o expirado

**Solución:**
```bash
# Verifica que estás usando un token válido:
# 1. Registra nuevo usuario
# 2. Login obtiene nuevo token
# 3. Usa token en header: Authorization: Bearer <token>

# En PowerShell, verifica token:
$token = "eyJ..."
Write-Host "Token expires at:" $token.Substring(0,50)...

# Si expiró, vuelve a hacer login
```

### ❌ Error: "Forbidden" en endpoints admin

**Causa:** Usuario no tiene `is_admin = true` o `role = 'admin'`

**Solución:**
```sql
-- Verifica perfil del usuario
SELECT id, email, is_admin, role FROM public.profiles WHERE email = 'test@example.com';

-- Si is_admin = false, actualiza:
UPDATE public.profiles SET is_admin = true, role = 'admin' WHERE email = 'test@example.com';
```

### ❌ Error: "CORS blocked" en frontend

**Causa:** Header Access-Control-Allow-Origin falta en Edge Function

**Solución:** Ya está incluido en todas las funciones, pero verifica:
```typescript
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
return new Response(..., { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
```

### ❌ Error: "Propuesta not found" al registrar evaluacion

**Causa:** La propuesta no existe o `visible = false`

**Solución:**
```sql
-- Verifica propuestas
SELECT id, sector, visible FROM public.propuestas LIMIT 5;

-- Si `visible = false`, actualiza:
UPDATE public.propuestas SET visible = true WHERE id = '...';
```

### ❌ Error: "RLS violation" en queries

**Causa:** Políticas RLS bloquean acceso

**Solución:**
```sql
-- Verifica policies
SELECT * FROM pg_policies WHERE tablename = 'propuestas';

-- Si falta alguna, recrearlas (ver SETUP.sql)
-- O deshabilita RLS temporalmente para debug:
ALTER TABLE public.propuestas DISABLE ROW LEVEL SECURITY;

-- Luego reactiva después de debug:
ALTER TABLE public.propuestas ENABLE ROW LEVEL SECURITY;
```

---

## 📊 Monitoreo Post-Deploy

### Verificar Logs de Edge Functions

```bash
# Ver logs en tiempo real
supabase functions logs --follow --project-ref <PROJECT_REF>

# Buscar errores específicos
supabase functions logs --project-ref <PROJECT_REF> | grep -i error
```

### Verificar Performance

```sql
-- En SQL Editor: checks tabla más usada
SELECT COUNT(*) FROM public.evaluaciones;
SELECT COUNT(*) FROM public.propuestas;

-- Si muchas filas, considera índices:
CREATE INDEX idx_evaluaciones_tipo ON public.evaluaciones(tipo);
CREATE INDEX idx_propuestas_candidato ON public.propuestas(candidato_id);
```

---

## 🎉 Success Checklist

- ✅ Todas las migraciones aplicadas sin errores
- ✅ Todas las edge functions deployed
- ✅ Tests rápidos pasan (register, login, search candidatos)
- ✅ RLS habilitado y políticas verificadas
- ✅ Admin usuario creado
- ✅ Candidatos/Propuestas seed data importados
- ✅ Frontend conecta a endpoints con token válido
- ✅ TypeScript sin errores

**Estatus: 🚀 LISTO PARA PRODUCCIÓN**

---

## 📞 Support

**Para errores o preguntas:**
1. Revisa [Troubleshooting](#troubleshooting) arriba
2. Verifica logs: `supabase functions logs --project-ref <PROJECT_REF>`
3. Consulta documentación oficial: https://supabase.com/docs
4. Abre issue en GitHub con logs completos

**Fecha de última actualización:** 2025-11-14
