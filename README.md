# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/1c7dd843-3f79-40ca-b03e-f5248b6a73d1

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/1c7dd843-3f79-40ca-b03e-f5248b6a73d1) and start prompting.

# 🗳️ Political Match - Plataforma de Evaluación Electoral

[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3-61dafb)](https://react.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-2.81-3ecf8e)](https://supabase.com/)
[![Status](https://img.shields.io/badge/Status-Production%20Ready-success)](https://github.com)

**Una plataforma interactiva para que usuarios evalúen propuestas de candidatos políticos y descubran afinidades electorales.**

---

## 🎯 Características

- ✅ **Autenticación segura** con Supabase Auth (email/DNI)
- ✅ **Interfaz swipe** para evaluar propuestas (like/dislike/skip)
- ✅ **Cálculo de match** en tiempo real basado en evaluaciones
- ✅ **Ranking de candidatos** por afinidad electoral
- ✅ **Admin dashboard** para gestión de propuestas (lista, crear, editar)
- ✅ **Almacenamiento offline** con sincronización automática
- ✅ **Row-Level Security (RLS)** en base de datos para privacidad
- ✅ **11 Edge Functions** serverless en Supabase

---

## 🚀 Inicio Rápido

### Requisitos
- Node.js 16+ (recomendado 18+)
- npm 8+
- Cuenta Supabase activa

### Instalación

```bash
# 1. Clonar repositorio
git clone <YOUR_GIT_URL>
cd NuevoProyecto/political-match

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
# Copia .env.example a .env.local y completa con tus credenciales:
cp .env.example .env.local

# 4. Iniciar servidor de desarrollo
npm run dev

# 5. Abrir en navegador
# http://localhost:5173
```

### Variables de Entorno (`.env.local`)

```bash
# Supabase
VITE_SUPABASE_URL=https://[project-ref].supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...your_anon_key...

# (Para desarrollo local solamente)
SUPABASE_URL=https://[project-ref].supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ...service_role_key...
```

---

## 📚 Documentación

| Documento | Descripción |
|-----------|------------|
| **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)** | Guía paso-a-paso para deploy en producción |
| **[API_REFERENCE.md](./API_REFERENCE.md)** | Referencia completa de todos los endpoints |
| **[CHANGES.md](./CHANGES.md)** | Resumen de cambios e integración |
| **[SETUP.sql](./supabase/SETUP.sql)** | Setup SQL de BD y migraciones |

---

## 🏗️ Arquitectura

### Stack Tecnológico

```
Frontend:  React 18 + TypeScript + Vite + Tailwind CSS
Backend:   Supabase Edge Functions (Deno)
Database:  PostgreSQL (Supabase)
Auth:      Supabase Auth (JWT)
State:     React Query + localStorage (offline-first)
```

### Estructura de Directorios

```
src/
├── components/
│   ├── onboarding/       # Flujo inicial (tutorial, selecciones)
│   ├── evaluation/       # Interfaz de evaluación (swiper)
│   ├── results/          # Visualización de resultados/ranking
│   ├── auth/             # Login/Register forms
│   └── ui/               # Componentes shadcn/ui
├── pages/
│   ├── Auth.tsx          # Página de autenticación
│   ├── Evaluation.tsx    # Evaluación de propuestas
│   ├── Results.tsx       # Resultados y ranking
│   └── Index.tsx         # Homepage
├── lib/
│   ├── api.ts            # Adaptadores a Supabase
│   ├── matchCalculator.ts # Cálculo de matches
│   ├── constants.ts      # Metadatos (sectores, tipos)
│   ├── storage.ts        # Offline storage (localStorage)
│   └── sync.ts           # Sincronización periódica
├── types/
│   └── index.ts          # TypeScript types (Propuesta, Evaluacion, etc.)
└── App.tsx               # Router y layout principal

supabase/
├── migrations/
│   ├── 20251115022141_*.sql       # profiles, candidatos, interacciones
│   ├── 20251114120000_*.sql       # propuestas, evaluaciones + RLS
│   └── 20251114120100_*.sql       # admin fields (is_admin, role)
├── functions/
│   ├── register-user/             # Autenticación
│   ├── login-user/
│   ├── get-current-user/
│   ├── update-profile/
│   ├── register-evaluacion/       # Evaluación
│   ├── delete-evaluacion/
│   ├── get-evaluaciones-by-user/
│   ├── compute-ranking/           # Ranking
│   ├── create-propuesta/          # Admin
│   ├── list-propuestas/
│   ├── edit-propuesta/
│   └── search-candidatos/         # Búsqueda
└── SETUP.sql                      # Setup de admin y seed data
```

---

## 🔐 Seguridad

### Authentication Flow

```
1. Usuario registra: email + password + DNI → `register-user`
2. Crea auth.users + profiles entry
3. Usuario login: email + password → `login-user`
4. Retorna JWT token (expires en 3600 segundos)
5. Frontend almacena token en localStorage
6. Todas las requests posteriores incluyen: Authorization: Bearer <token>
7. Backend valida token con auth.getUser(token)
```

### RLS (Row-Level Security)

- **`profiles`**: Usuario solo ve/edita su propio perfil
- **`propuestas`**: Usuarios autenticados ven todas (visible=true); RLS de insert/update controlada por admin
- **`evaluaciones`**: Usuario solo ve sus propias evaluaciones; RLS enforza usuario_id = auth.uid()

### Rate Limiting

- No implementado en Edge Functions (Supabase lo hace automáticamente)
- Considerar agregar en futura versión para endpoints críticos

---

## 📡 API Endpoints

### 🟢 Autenticación (sin token)

- `POST /register-user` - Registrar nuevo usuario
- `POST /login-user` - Login y obtener token

### 🔵 Usuario (con token)

- `GET /get-current-user` - Obtener perfil
- `PATCH /update-profile` - Editar perfil
- `POST /register-evaluacion` - Registrar/actualizar evaluación
- `DELETE /delete-evaluacion` - Deshacer evaluación
- `GET /get-evaluaciones-by-user` - Mis evaluaciones

### 🟡 Admin (con token + role=admin)

- `GET /list-propuestas` - Listar propuestas (con filtros/paginación)
- `PATCH /edit-propuesta` - Editar propuesta
- `POST /create-propuesta` - Crear propuesta (service role)

### 🟠 Público (sin token)

- `GET /compute-ranking` - Ranking de candidatos
- `POST /search-candidatos` - Buscar candidatos

**👉 Ver [API_REFERENCE.md](./API_REFERENCE.md) para documentación completa con ejemplos.**

---

## 🚀 Deploy a Producción

### Opción 1: Supabase CLI (Recomendado)

```bash
# 1. Login en Supabase
supabase login

# 2. Aplicar migraciones
supabase db push --project-ref <PROJECT_REF>

# 3. Deploy Edge Functions
supabase functions deploy register-user --project-ref <PROJECT_REF>
supabase functions deploy login-user --project-ref <PROJECT_REF>
# ... (resto de funciones)

# 4. Setup admin en BD
# Ve a SQL Editor en dashboard.supabase.io y ejecuta:
# UPDATE profiles SET is_admin = true WHERE dni = 'YOUR_DNI';
```

### Opción 2: Dashboard Supabase (Manual)

1. **SQL Editor** → Ejecutar migraciones SQL una por una
2. **Functions** → Deploy manualmente cada función
3. **Database** → Verificar tablas y RLS

**👉 Ver [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) para guía paso-a-paso completa.**

---

## 🧪 Pruebas Locales

### Test End-to-End (PowerShell)

```powershell
# Variables
$URL = "https://[project].supabase.co/functions/v1"

# 1. Registrar usuario
$register = @{
    email = "test@example.com"
    password = "TestPass123!"
    dni = "12345678"
    nombre_completo = "Test User"
    fecha_nacimiento = "1990-01-01"
} | ConvertTo-Json

$registerResp = Invoke-RestMethod -Method Post -Uri "$URL/register-user" `
  -Body $register -Headers @{ "Content-Type" = "application/json" }
Write-Host "Register: $($registerResp.user.id)"

# 2. Login
$login = @{ email = "test@example.com"; password = "TestPass123!" } | ConvertTo-Json
$loginResp = Invoke-RestMethod -Method Post -Uri "$URL/login-user" `
  -Body $login -Headers @{ "Content-Type" = "application/json" }
$token = $loginResp.session.access_token
Write-Host "Token: $($token.Substring(0,20))..."

# 3. Get user
Invoke-RestMethod -Method Get -Uri "$URL/get-current-user" `
  -Headers @{ "Authorization" = "Bearer $token" }

# 4. Search candidatos
$search = @{ tipo_candidatura = "presidente" } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "$URL/search-candidatos" -Body $search `
  -Headers @{ "Content-Type" = "application/json" }

# 5. Compute ranking
Invoke-RestMethod -Method Get -Uri "$URL/compute-ranking"
```

---

## 🔧 Desarrollo Local

### Iniciar Supabase Local

```bash
# Iniciar contenedores Docker
supabase start

# Esperar a que inicialice (2-3 min)
# Luego, las variables de entorno se actualizarán automáticamente

# Ver logs
supabase logs --all

# Parar
supabase stop
```

### Run Tests

```bash
# Linter
npm run lint

# TypeScript checks
npx tsc --noEmit

# Build
npm run build
```

---

## 📊 Estado del Proyecto

### ✅ Completado (v1.0)

- [x] Base de datos diseñada y migraciones creadas
- [x] 11 Edge Functions implementadas
- [x] Autenticación con Supabase Auth
- [x] Sistema de evaluaciones con RLS
- [x] Cálculo de rankings
- [x] Frontend con React + TypeScript
- [x] Offline storage + sync
- [x] Documentation (API, Deploy, Changes)

### 🔄 En Roadmap (v2.0)

- [ ] Admin dashboard con analytics
- [ ] Exportación de resultados (PDF/CSV)
- [ ] Notificaciones por email
- [ ] Mobile app (React Native)
- [ ] Tests E2E (Playwright)
- [ ] Integration con APIs externas
- [ ] Blockchain audit trail (opcional)

---

## 🤝 Contribuir

1. Fork el repositorio
2. Crea rama: `git checkout -b feature/nueva-funcionalidad`
3. Commit cambios: `git commit -m 'Add nueva funcionalidad'`
4. Push a rama: `git push origin feature/nueva-funcionalidad`
5. Abre Pull Request

---

## 📞 Soporte

- **Documentación técnica**: Ver [docs/](./docs/) o archivos `.md` en root
- **Issues & Bugs**: Abre issue en GitHub
- **API Questions**: Consulta [API_REFERENCE.md](./API_REFERENCE.md)
- **Deployment Help**: Ver [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

---

## 📄 Licencia

MIT License - Ver [LICENSE](./LICENSE) para detalles

---

## 🙏 Agradecimientos

- Supabase por la plataforma
- React y comunidad
- Shadcn/ui por componentes

---

**Última actualización:** 2025-11-14  
**Versión:** 1.0 - Production Ready  
**Mantainer:** GitHub Copilot

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/1c7dd843-3f79-40ca-b03e-f5248b6a73d1) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
