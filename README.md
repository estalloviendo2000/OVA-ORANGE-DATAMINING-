# OVA — Orange Data Mining: Árboles de Decisión

Objeto Virtual de Aprendizaje (OVA) full-stack para enseñar el uso de Orange Data Mining con árboles de decisión, dirigido a estudiantes universitarios de ciencia de datos.

---

## Flujo de Datos

```
MongoDB ←→ NestJS (ova-backend) ←→ Nuxt Server API (/server/api/) ←→ Pinia Store ←→ Pages ←→ Components
```

Los tokens JWT se guardan en **cookies HttpOnly** (nunca en localStorage). La capa `server/api/` de Nuxt actúa como proxy seguro entre el frontend y el backend.

---

## Requisitos Previos

| Herramienta | Versión mínima |
|---|---|
| Node.js | v18+ |
| npm | v9+ |
| MongoDB | v6+ (local o Atlas) |

---

## Estructura del Proyecto

```
OVA/
├── ova-backend/          # API NestJS
│   ├── src/
│   │   ├── auth/         # Módulo de autenticación JWT
│   │   ├── users/        # Módulo de usuarios
│   │   ├── progress/     # Módulo de progreso estudiantil
│   │   ├── activities/   # Módulo de actividades del OVA
│   │   └── seed/         # Script de datos iniciales
│   ├── .env
│   └── package.json
│
└── ova-frontend/         # App Nuxt 3
    ├── pages/            # Páginas (login, dashboard, competencia, etapa)
    ├── components/       # Componentes de actividades
    ├── stores/           # Stores Pinia (auth, progress, activities)
    ├── server/api/       # Capa proxy hacia NestJS
    ├── layouts/          # Layouts (default autenticado, auth)
    ├── middleware/        # Middleware de autenticación
    ├── assets/css/       # Estilos globales Bootstrap 5
    ├── .env
    └── package.json
```

---

## Instalación

### 1. Backend (NestJS)

```bash
cd ova-backend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tu configuración de MongoDB
```

Contenido del `.env`:
```env
MONGO_URI=mongodb://localhost:27017/ova-orange-db
JWT_SECRET=ova_jwt_secret_super_seguro_2024
JWT_REFRESH_SECRET=ova_jwt_refresh_secret_super_seguro_2024
PORT=3001
```

### 2. Frontend (Nuxt 3)

```bash
cd ova-frontend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
```

Contenido del `.env`:
```env
NUXT_API_BASE_URL=http://localhost:3001
```

---

## Ejecución

### Paso 1: Iniciar MongoDB

```bash
# Si tienes MongoDB instalado localmente
mongod

# O usa MongoDB Atlas (actualiza MONGO_URI en .env)
```

### Paso 2: Cargar los datos del OVA (Seed)

```bash
cd ova-backend
npm run seed
```

Esto carga las **45 actividades** del OVA en MongoDB:
- Competencia 1 (15 actividades): Preparar datos
- Competencia 2 (15 actividades): Construir e interpretar árboles
- Competencia 3 (15 actividades): Evaluar el modelo

### Paso 3: Iniciar el Backend

```bash
cd ova-backend
npm run start:dev
# Servidor corriendo en http://localhost:3001
```

### Paso 4: Iniciar el Frontend

```bash
cd ova-frontend
npm run dev
# Aplicación disponible en http://localhost:3000
```

---

## Competencias del OVA

### Competencia 1 — Preparar Datos
| Elemento | Contenido |
|---|---|
| 1 | Identificar atributos numéricos y categóricos |
| 2 | Determinar la variable objetivo (target) |
| 3 | Seleccionar atributos relevantes para el árbol |

### Competencia 2 — Construir e Interpretar Árboles
| Elemento | Contenido |
|---|---|
| 1 | Configurar parámetros del árbol en Orange (profundidad, criterio) |
| 2 | Interpretar nodos, ramas y hojas |
| 3 | Trazar y describir rutas de decisión |

### Competencia 3 — Evaluar el Modelo
| Elemento | Contenido |
|---|---|
| 1 | Identificar aciertos y errores en la tabla de predicciones |
| 2 | Calcular la precisión: `Aciertos ÷ Total × 100` |
| 3 | Interpretar la confiabilidad del modelo según el contexto |

### Secuencia de aprendizaje por elemento
```
Exploración → Conceptualización → Aplicación → Síntesis → Evaluación
```

---

## Endpoints del Backend (NestJS)

### Auth — `/api/auth`
| Método | Ruta | Descripción |
|---|---|---|
| POST | `/register` | Registrar usuario |
| POST | `/login` | Iniciar sesión |
| POST | `/refresh` | Renovar access token |
| GET | `/me` | Datos del usuario (JWT) |

### Users — `/api/users`
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/me` | Perfil del usuario autenticado |

### Progress — `/api/progress`
| Método | Ruta | Descripción |
|---|---|---|
| POST | `/` | Guardar/actualizar progreso |
| GET | `/me` | Todo el progreso del usuario |
| GET | `/me/resumen` | Resumen por competencia |

### Activities — `/api/activities`
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Todas las actividades |
| GET | `/:comp/:elem/:etapa` | Actividad específica |

---

## Server API de Nuxt (Capa Proxy)

| Archivo | Ruta HTTP |
|---|---|
| `server/api/auth/login.post.ts` | POST `/api/auth/login` |
| `server/api/auth/register.post.ts` | POST `/api/auth/register` |
| `server/api/auth/refresh.post.ts` | POST `/api/auth/refresh` |
| `server/api/auth/logout.post.ts` | POST `/api/auth/logout` |
| `server/api/auth/me.get.ts` | GET `/api/auth/me` |
| `server/api/progress/index.get.ts` | GET `/api/progress` |
| `server/api/progress/guardar.post.ts` | POST `/api/progress/guardar` |
| `server/api/progress/resumen.get.ts` | GET `/api/progress/resumen` |
| `server/api/activities/index.get.ts` | GET `/api/activities` |
| `server/api/activities/[c]/[e]/[et].get.ts` | GET `/api/activities/:c/:e/:et` |

---

## Tecnologías Utilizadas

### Backend
- **NestJS** — Framework Node.js con decoradores TypeScript
- **MongoDB + Mongoose** — Base de datos NoSQL con ODM
- **JWT** — Autenticación con access token (15min) + refresh token (7 días)
- **bcrypt** — Hash seguro de contraseñas (12 rondas)
- **class-validator** — Validación de DTOs

### Frontend
- **Nuxt 3** — Framework Vue 3 con SSR y server routes
- **Pinia** — Store de estado (reemplaza Vuex)
- **Bootstrap 5** — Framework CSS con componentes responsivos
- **Bootstrap Icons** — Iconografía SVG
- **Inter** (Google Fonts) — Tipografía principal

---

## Seguridad

- ✅ Contraseñas hasheadas con bcrypt (12 rondas de sal)
- ✅ Tokens JWT en cookies **HttpOnly** (inaccesibles desde JavaScript del cliente)
- ✅ Access token de corta duración (15 minutos)
- ✅ Refresh token de larga duración (7 días) con rotación
- ✅ CORS configurado para permitir solo el origen del frontend
- ✅ Validación de DTOs con class-validator en todos los endpoints
- ✅ Middleware de autenticación en todas las rutas excepto `/login` y `/registro`

---

## Solución de Problemas

**Error de conexión a MongoDB:**
```bash
# Verificar que MongoDB esté corriendo
mongod --version
# En Windows: net start MongoDB
```

**Error "Cannot find module" en el seed:**
```bash
cd ova-backend
npm install  # Asegúrate de tener todas las dependencias
npm run seed
```

**El frontend no puede conectar al backend:**
```bash
# Verificar NUXT_API_BASE_URL en ova-frontend/.env
# Verificar que el backend esté corriendo en el puerto 3001
# Verificar configuración CORS en ova-backend/src/main.ts
```

---

## Contribución

Este proyecto fue generado como OVA educativo. Para extenderlo:

1. Agregar nuevas actividades: modificar `src/seed/seed-data.ts` y ejecutar `npm run seed`
2. Agregar nuevos tipos de actividad: crear componente `Activity[Tipo].vue` y registrarlo en el mapa de `[etapa].vue`
3. Agregar nuevas competencias: actualizar `utils/competencias.ts` y los seeds correspondientes
