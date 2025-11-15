# PLAN DE IMPLEMENTACIÓN COMPLETA - Sistema Electoral 2026

## 📊 DIAGNÓSTICO ACTUAL (14/11/2025)

### ✅ COMPLETADO
- **Backend Edge Functions**: 13 funciones creadas y operacionales
  - Autenticación: `register-user`, `login-user`, `login-with-dni`
  - Evaluación: `register-evaluacion`, `delete-evaluacion`, `get-evaluaciones-by-user`
  - Datos: `list-propuestas`, `search-candidatos`, `compute-ranking`
  - Usuarios: `get-current-user`, `update-profile`
  - Admin: `create-propuesta`, `edit-propuesta`
  
- **Tipos TypeScript**: Estructura base con tipos completos
- **API Client**: Funciones para integración con Supabase
- **Frontend Base**: App.tsx con routing base, AuthContext implementado
- **UI Components**: shadcn/ui completamente integrado

### ⚠️ PENDIENTE - BACKEND

1. **Migración BD - Campos Admin**
   - Tabla `profiles`: agregar campos `is_admin`, `role`, `tutorialCompletado`
   - Tabla `propuestas`: agregar `texto_simplificado`, `impacto_esperado`, `ejemplo_real`
   - Tabla `candidatos`: campos faltantes (biografía, partido, etc)

2. **Edge Functions Faltantes**
   - `POST /logout`: Invalidar sesión
   - `GET /propuestas/filtradas`: Con filtros avanzados
   - `POST /evaluaciones/undo`: Deshacer última acción
   - `GET /propuestas/:id/lenguaje-simple`: Endpoint específico
   - Endpoints de candidatos y partidos
   - Endpoints de resultados electorales

3. **RLS Policies**
   - Verificar y completar políticas de seguridad
   - Roles y permisos para admins

### ⚠️ PENDIENTE - FRONTEND

1. **Navegación y Layout**
   - TabBar inferior con 5 pestañas principales
   - Sidebar/Menu para opciones adicionales
   - Headers consistentes

2. **Pantallas Críticas (RF-001 a RF-013)**
   - ✅ Auth: Registro/Login (parcial)
   - ❌ Home: Dashboard con progreso y match
   - ❌ Tutorial: 4 pantallas onboarding
   - ❌ CandidaturaSelector: Selección tipo candidatura
   - ❌ TopicsSelector: Selección temas de interés
   - ❌ Evaluation: Cards Tinder con swipe
   - ❌ Results: Ranking candidatos

3. **Componentes Reutilizables**
   - SwiperCard: Card animada con deslizamiento
   - LenguajeSimpleModal: Modal para explicaciones
   - ProgressBar: Indicador de progreso
   - UndoButton: Botón deshacer

4. **Estado Global**
   - Zustand store para usuario, evaluaciones, resultados
   - Persistencia con localStorage
   - Sincronización offline/online

## 🎯 ORDEN DE IMPLEMENTACIÓN RECOMENDADO

### FASE 1: BACKEND CRÍTICO (2-3 horas)
1. ✅ Ejecutar migración BD con campos faltantes
2. ✅ Completar RLS policies
3. ✅ Crear Edge Functions de logout
4. ✅ Verificar todos los endpoints existentes

### FASE 2: FRONTEND - ESTRUCTURA (3-4 horas)
1. ✅ Crear layout base con TabBar
2. ✅ Implementar navegación principal
3. ✅ Crear Home/Dashboard
4. ✅ Configurar estado global con Zustand

### FASE 3: FRONTEND - CORE EVALUACIÓN (4-5 horas)
1. ✅ Tutorial interactivo (4 pantallas)
2. ✅ CandidaturaSelector
3. ✅ TopicsSelector
4. ✅ SwiperCard con animaciones
5. ✅ Evaluation screen completa

### FASE 4: FRONTEND - RESULTADOS (3-4 horas)
1. ✅ Pantalla de resultados
2. ✅ Ranking de candidatos
3. ✅ Compartir resultados
4. ✅ Comparador básico

### FASE 5: INTEGRACIÓN Y TESTING (2-3 horas)
1. ✅ Conectar frontend con backend
2. ✅ Testing de flujo completo
3. ✅ Ajustes UI/UX
4. ✅ Optimización de performance

## 📋 REQUERIMIENTOS PRIORITARIOS (MVP)

### RF Alta Prioridad (FASE 1-3):
- RF-001 a RF-004: Autenticación ✅ Parcial
- RF-005 a RF-007: Onboarding y Filtros ❌
- RF-008 a RF-013: Evaluación Core ❌
- RF-014 a RF-017: Match Electoral ❌

### RF Media Prioridad (FASE 4):
- RF-018 a RF-027: Candidatos y Partidos ❌
- RF-028 a RF-029: Comparación ❌
- RF-030 a RF-031: Búsqueda y Filtros ❌

## 🛠️ DECISIONES TÉCNICAS

### Stack Frontend
- **Framework**: React + Vite
- **Routing**: React Router v6
- **UI**: shadcn/ui + Tailwind CSS
- **Estado Global**: Zustand
- **Animaciones**: Framer Motion
- **Queries**: TanStack React Query

### Stack Backend
- **Database**: PostgreSQL (Supabase)
- **Edge Functions**: Deno
- **Authentication**: JWT (Supabase Auth)
- **Storage**: S3 (para imágenes)

### Componentes Específicos
- **Swiper**: Embla Carousel React (alternativa: react-swiper)
- **Modales**: Dialog de Radix UI
- **Notificaciones**: Sonner

## 🚀 PRÓXIMOS PASOS

1. **Ahora**: Ejecutar migraciones BD pendientes
2. **Luego**: Crear layout principal y TabBar
3. **Entonces**: Implementar flujo de evaluación
4. **Finalmente**: Testing e integración completa

---

**Última actualización**: 14/11/2025
**Estado General**: 30% completado | 70% pendiente
**Tiempo estimado restante**: 14-18 horas de desarrollo
