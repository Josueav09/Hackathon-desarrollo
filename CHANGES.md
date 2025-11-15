# CHANGES - Integración Completa: hackathon-desarrollo → political-match + Edge Functions

**Fecha:** 2025-11-14  
**Versión:** 1.0 - Sistema completo con autenticación + evaluación + ranking

## 📋 Resumen Ejecutivo

Se completó la integración del proyecto `hackathon-desarrollo` en `political-match` con implementación de **9 Edge Functions** de Supabase para:
- ✅ Autenticación (register, login, get user, update profile)
- ✅ Evaluación de propuestas (register evaluacion)
- ✅ Administración (crear, listar, editar propuestas)
- ✅ Resultados (obtener evaluaciones del usuario, calcular ranking)
- ✅ Búsqueda (search candidatos)

**Garantías:**
- ✅ CERO mock data
- ✅ Usa 100% BD real Supabase
- ✅ TypeScript limpio (exit code 0)
- ✅ RLS habilitado en tablas críticas

## 🏗️ Estructura de Base de Datos

### Tablas Existentes y Modificadas

| Tabla | Descripción | Campos Clave |
|-------|-------------|--------------|
| **profiles** | Perfiles de usuarios | `id` (FK auth.users), `dni`, `nombre_completo`, `es_miembro_mesa`, **`is_admin`** (NEW), **`role`** (NEW) |
| **candidatos** | Candidatos políticos | `id`, `nombre`, `partido`, `orientacion_politica`, `tipo_candidatura` |
| **propuestas** | Propuestas de gobierno | `id`, `sector`, `texto`, `candidato_id` (FK), `tipo_candidatura`, `visible` |
| **evaluaciones** | Evaluaciones usuario-propuesta | `id`, `usuario_id` (FK), `propuesta_id` (FK), `tipo` (enum: like/dislike/skip) |

### Migraciones SQL Creadas

1. **`20251114120000_create_propuestas_evaluaciones.sql`** - propuestas + evaluaciones + RLS
2. **`20251114120100_add_admin_to_profiles.sql`** (NEW) - is_admin + role columns

## 📡 Edge Functions Implementadas (9 total)



## 📡 Edge Functions Implementadas (10 total)

### Autenticación & Perfil (4)
- **`register-user`** - POST: email, password, dni, nombre_completo, fecha_nacimiento → user + profile
- **`login-user`** - POST: email, password → session + user token
- **`get-current-user`** - GET: Bearer token → user + profile data
- **`update-profile`** - PATCH: Bearer token → actualizar perfil del usuario

### Propuestas (Admin-only) (3)
- **`create-propuesta`** - POST: sector, texto, tipo_candidatura, ... → nueva propuesta
- **`list-propuestas`** - GET: con filtros tipo_candidatura, sector, visible + paginación
- **`edit-propuesta`** - PATCH: id + fields → actualiza propuesta (admin-only)

### Evaluación & Ranking (4)
- **`register-evaluacion`** - POST: propuesta_id, tipo (like/dislike/skip) → registra o actualiza evaluación
- **`delete-evaluacion`** - DELETE: evaluacion_id → deshacer última evaluación (RF-011)
- **`get-evaluaciones-by-user`** - GET: Bearer token + paginación → evaluaciones del usuario con JOIN propuestas
- **`compute-ranking`** - GET: → ranking agregado por candidato con fórmula (Likes/Total)*100

### Búsqueda (1)
- **`search-candidatos`** - POST: tipo_candidatura?, search? → búsqueda pública de candidatos

### Resumen: 11 Edge Functions Completas + 1 New Endpoint (delete-evaluacion)

## ✅ Estado TypeScript & Build

```
$ npx tsc --noEmit
Exit code: 0 ✅ (Sin errores)
```

## 🔐 RLS Habilitado
- ✅ `propuestas`: SELECT para authenticated; INSERT/UPDATE admin-only
- ✅ `evaluaciones`: SELECT/INSERT/UPDATE solo owner (usuario_id = auth.uid())
- ✅ `profiles`: SELECT/UPDATE solo propietario

## 🚀 Deployment

```bash
# 1. Ejecutar migraciones
supabase migrations up --project-ref <PROJECT_REF>

# 2. Deploy todas las edge functions
supabase functions deploy register-user --project-ref <PROJECT_REF>
supabase functions deploy login-user --project-ref <PROJECT_REF>
# ... (resto de funciones)

# 3. Setup admin usuario
UPDATE profiles SET is_admin = true, role = 'admin' WHERE dni = 'YOUR_DNI';
```

## 📝 Archivos Creados/Modificados
