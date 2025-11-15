# 📚 API Reference - Political Match Edge Functions

**Status:** ✅ Production Ready (v1.0)  
**Base URL:** `https://<PROJECT_REF>.supabase.co/functions/v1/`

---

## Autenticación & Perfil

### 1. `POST /register-user`

**Descripción:** Registra nuevo usuario con autenticación  
**Autenticación:** NO requerida (pública)

**Request:**
```json
{
  "email": "usuario@example.com",
  "password": "SecurePass123!",
  "dni": "12345678",
  "nombre_completo": "Juan Pérez Gómez",
  "fecha_nacimiento": "1990-01-15"
}
```

**Response (201 Created):**
```json
{
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "usuario@example.com",
    "user_metadata": {}
  },
  "message": "Registration successful"
}
```

**Errores:**
- `400 Bad Request`: Falta email, password, dni, nombre_completo o fecha_nacimiento
- `500 Error`: DNI duplicado o error de BD

---

### 2. `POST /login-user`

**Descripción:** Autentica usuario y devuelve session token  
**Autenticación:** NO requerida (pública)

**Request:**
```json
{
  "email": "usuario@example.com",
  "password": "SecurePass123!"
}
```

**Response (200 OK):**
```json
{
  "session": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "token_type": "bearer",
    "expires_in": 3600,
    "refresh_token": "..."
  },
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "usuario@example.com"
  }
}
```

**Errores:**
- `400 Bad Request`: Falta email o password
- `401 Unauthorized`: Credenciales inválidas

---

### 3. `GET /get-current-user`

**Descripción:** Obtiene perfil completo del usuario autenticado  
**Autenticación:** ✅ Requerida (Bearer token)

**Headers:**
```
Authorization: Bearer <ACCESS_TOKEN>
```

**Response (200 OK):**
```json
{
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "usuario@example.com",
    "profile": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "dni": "12345678",
      "nombre_completo": "Juan Pérez Gómez",
      "fecha_nacimiento": "1990-01-15",
      "lugar_votacion": "Lima, Perú",
      "es_miembro_mesa": false,
      "is_admin": false,
      "role": "user",
      "created_at": "2025-11-14T10:30:00Z",
      "updated_at": "2025-11-14T10:30:00Z"
    }
  }
}
```

**Errores:**
- `401 Unauthorized`: Token falta, inválido o expirado

---

### 4. `PATCH /update-profile`

**Descripción:** Actualiza campos del perfil del usuario autenticado  
**Autenticación:** ✅ Requerida (Bearer token)

**Headers:**
```
Authorization: Bearer <ACCESS_TOKEN>
Content-Type: application/json
```

**Request:**
```json
{
  "nombre_completo": "Juan Pérez Flores",
  "lugar_votacion": "Arequipa, Perú",
  "es_miembro_mesa": true
}
```

**Response (200 OK):**
```json
{
  "profile": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "nombre_completo": "Juan Pérez Flores",
    "lugar_votacion": "Arequipa, Perú",
    "es_miembro_mesa": true,
    "updated_at": "2025-11-14T11:00:00Z"
  }
}
```

**Errores:**
- `401 Unauthorized`: Token inválido
- `500 Error`: Error al actualizar BD

---

## Propuestas (Admin-only)

### 5. `POST /create-propuesta`

**Descripción:** Crea nueva propuesta de gobierno  
**Autenticación:** Service Role (backend only - no exponer en cliente)

**Request:**
```json
{
  "sector": "economia",
  "texto": "Implementar sistema tributario progresivo para reducir desigualdad",
  "texto_simplificado": "Impuestos progresivos",
  "impacto_esperado": "Reducir desigualdad en 15%",
  "ejemplo_real": "Modelo implementado en Costa Rica",
  "fuente": "Propuesta oficial del candidato",
  "partido_id": null,
  "candidato_id": "550e8400-e29b-41d4-a716-446655440001",
  "tipo_candidatura": "presidente",
  "visible": true
}
```

**Response (201 Created):**
```json
{
  "propuesta": {
    "id": "550e8400-e29b-41d4-a716-446655440100",
    "sector": "economia",
    "texto": "Implementar sistema tributario...",
    "candidato_id": "550e8400-e29b-41d4-a716-446655440001",
    "tipo_candidatura": "presidente",
    "visible": true,
    "created_at": "2025-11-14T10:30:00Z"
  }
}
```

**Errores:**
- `400 Bad Request`: Faltan campos requeridos (sector, texto, tipo_candidatura)
- `500 Error`: Error al insertar

---

### 6. `GET /list-propuestas?tipo_candidatura=presidente&sector=economia&page=1&limit=20`

**Descripción:** Lista propuestas con filtros y paginación  
**Autenticación:** ✅ Requerida + Admin role

**Query Parameters:**
- `tipo_candidatura` (opcional): presidente, diputados, senadores_nacional, etc.
- `sector` (opcional): economia, salud, educacion, etc.
- `visible` (opcional): true / false
- `page` (default: 1): número de página
- `limit` (default: 20): propuestas por página

**Response (200 OK):**
```json
{
  "propuestas": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440100",
      "sector": "economia",
      "texto": "Implementar sistema tributario...",
      "candidato_id": "550e8400-e29b-41d4-a716-446655440001",
      "visible": true,
      "created_at": "2025-11-14T10:30:00Z"
    },
    {}
  ],
  "total": 45,
  "page": 1,
  "limit": 20
}
```

**Errores:**
- `401 Unauthorized`: Token inválido
- `403 Forbidden`: Usuario no es admin

---

### 7. `PATCH /edit-propuesta`

**Descripción:** Actualiza propuesta existente  
**Autenticación:** ✅ Requerida + Admin role

**Request:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440100",
  "texto": "Implementar sistema tributario MEJORADO",
  "visible": false
}
```

**Response (200 OK):**
```json
{
  "propuesta": {
    "id": "550e8400-e29b-41d4-a716-446655440100",
    "texto": "Implementar sistema tributario MEJORADO",
    "visible": false,
    "updated_at": "2025-11-14T11:00:00Z"
  }
}
```

**Errores:**
- `400 Bad Request`: Falta `id`
- `401 Unauthorized`: Token inválido
- `403 Forbidden`: Usuario no es admin
- `404 Not Found`: Propuesta no existe

---

## Evaluación & Ranking

### 8. `POST /register-evaluacion`

**Descripción:** Registra o actualiza evaluación de propuesta por usuario  
**Autenticación:** ✅ Requerida (Bearer token)

**Request:**
```json
{
  "propuesta_id": "550e8400-e29b-41d4-a716-446655440100",
  "tipo": "like"
}
```

**Response (201 Created) - Nueva evaluación:**
```json
{
  "evaluacion": {
    "id": "550e8400-e29b-41d4-a716-446655440200",
    "usuario_id": "550e8400-e29b-41d4-a716-446655440000",
    "propuesta_id": "550e8400-e29b-41d4-a716-446655440100",
    "tipo": "like",
    "created_at": "2025-11-14T10:30:00Z"
  },
  "updated": false
}
```

**Response (200 OK) - Evaluación actualizada:**
```json
{
  "evaluacion": {
    "id": "550e8400-e29b-41d4-a716-446655440200",
    "tipo": "dislike",
    "updated_at": "2025-11-14T11:00:00Z"
  },
  "updated": true
}
```

**Enum `tipo`:**
- `like`: Me gusta esta propuesta
- `dislike`: No me gusta
- `skip`: Pasar / No opinion

**Errores:**
- `400 Bad Request`: Falta propuesta_id o tipo inválido
- `401 Unauthorized`: Token inválido
- `404 Not Found`: Propuesta no existe o no visible
- `410 Gone`: Propuesta no disponible (visible=false)

---

### 9. `DELETE /delete-evaluacion`

**Descripción:** Deshacer / eliminar evaluación (RF-011)  
**Autenticación:** ✅ Requerida (Bearer token)

**Request:**
```json
{
  "evaluacion_id": "550e8400-e29b-41d4-a716-446655440200"
}
```

**Response (200 OK):**
```json
{
  "message": "Evaluacion deleted",
  "evaluacion_id": "550e8400-e29b-41d4-a716-446655440200"
}
```

**Errores:**
- `400 Bad Request`: Falta evaluacion_id
- `401 Unauthorized`: Token inválido
- `403 Forbidden`: Evaluacion pertenece a otro usuario
- `404 Not Found`: Evaluacion no existe

---

### 10. `GET /get-evaluaciones-by-user?page=1&limit=20`

**Descripción:** Obtiene evaluaciones del usuario autenticado con datos de propuestas  
**Autenticación:** ✅ Requerida (Bearer token)

**Query Parameters:**
- `page` (default: 1): número de página
- `limit` (default: 20): evaluaciones por página

**Response (200 OK):**
```json
{
  "evaluaciones": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440200",
      "tipo": "like",
      "propuesta_id": "550e8400-e29b-41d4-a716-446655440100",
      "created_at": "2025-11-14T10:30:00Z",
      "propuestas": {
        "id": "550e8400-e29b-41d4-a716-446655440100",
        "sector": "economia",
        "texto": "Implementar sistema tributario...",
        "candidato_id": "550e8400-e29b-41d4-a716-446655440001",
        "visible": true
      }
    }
  ],
  "total": 15,
  "page": 1,
  "limit": 20
}
```

**Errores:**
- `401 Unauthorized`: Token inválido

---

### 11. `GET /compute-ranking`

**Descripción:** Calcula ranking agregado de candidatos por evaluaciones  
**Autenticación:** NO requerida (pública)  
**Fórmula:** Score = (Likes del candidato / Total evaluaciones) × 100

**Response (200 OK):**
```json
{
  "ranking": [
    {
      "candidato_id": "550e8400-e29b-41d4-a716-446655440001",
      "candidato_nombre": "Juan Pérez",
      "likes": 87,
      "total": 125,
      "score": 69.6
    },
    {
      "candidato_id": "550e8400-e29b-41d4-a716-446655440002",
      "candidato_nombre": "María García",
      "likes": 56,
      "total": 125,
      "score": 44.8
    }
  ],
  "total_evaluaciones": 250
}
```

**Errores:**
- `500 Error`: Error al agregar datos

---

## Búsqueda

### 12. `POST /search-candidatos`

**Descripción:** Búsqueda pública de candidatos  
**Autenticación:** NO requerida (pública)

**Request:**
```json
{
  "tipo_candidatura": "presidente",
  "search": "Juan"
}
```

**Response (200 OK):**
```json
{
  "candidatos": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "nombre": "Juan Pérez",
      "foto_url": "https://example.com/juan.jpg",
      "partido": "Partido A",
      "edad": 45,
      "orientacion_politica": "izquierda",
      "tipo_candidatura": "presidente"
    }
  ]
}
```

**Errores:**
- `500 Error`: Error en búsqueda

---

## Status Codes

| Code | Significado |
|------|-------------|
| 200 | OK - Operación exitosa |
| 201 | Created - Recurso creado |
| 400 | Bad Request - Validación falla |
| 401 | Unauthorized - Token inválido o falta |
| 403 | Forbidden - Permisos insuficientes |
| 404 | Not Found - Recurso no existe |
| 410 | Gone - Recurso no disponible (propuesta invisible) |
| 500 | Error - Error del servidor |

---

## Ejemplos de Implementación

### Cliente TypeScript (React)

```typescript
const API_URL = import.meta.env.VITE_SUPABASE_URL;

// Registrar usuario
async function registerUser(email: string, password: string, dni: string) {
  const res = await fetch(`${API_URL}/functions/v1/register-user`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, dni, nombre_completo: 'Nombre', fecha_nacimiento: '1990-01-01' })
  });
  return res.json();
}

// Login y guardar token
async function loginUser(email: string, password: string) {
  const res = await fetch(`${API_URL}/functions/v1/login-user`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  localStorage.setItem('token', data.session.access_token);
  return data;
}

// Registrar evaluación
async function registerEvaluacion(propuestaId: string, tipo: 'like' | 'dislike' | 'skip') {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/functions/v1/register-evaluacion`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ propuesta_id: propuestaId, tipo })
  });
  return res.json();
}

// Obtener ranking
async function getCompareRanking() {
  const res = await fetch(`${API_URL}/functions/v1/compute-ranking`);
  return res.json();
}
```

---

**Última actualización:** 2025-11-14
