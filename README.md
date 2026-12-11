# Tu Videojuego — Final de Aplicaciones Híbridas (2026)

**Integrantes:** Facundo Altuna y Francisco Olivares.  
**Institución:** Escuela Multimedial Da Vinci.  
**Materia:** Aplicaciones Híbridas.  
**Trabajo:** Final, continuación y ampliación del segundo parcial.

## Descripción

Aplicación web MERN de videojuegos y jugadores, con **FrontOffice público** para consultar el catálogo, los perfiles de jugadores y filtrar por nombre, género o plataforma; y **BackOffice privado** para administrar videojuegos, jugadores y usuarios. Los formularios se validan en React y en la API. Los usuarios se registran e inician sesión mediante JWT; las contraseñas se guardan con hash bcrypt. La base de datos está en MongoDB.

## Tecnologías

- **Frontend:** React 19, Vite 6, React Router 7, componentes funcionales, hooks, Context API y CSS responsive.
- **Backend:** Node.js 22 o superior, Express 5, API REST con controladores, rutas, servicios y middleware.
- **Base de datos:** MongoDB Atlas (driver MongoDB 6).
- **Seguridad:** JWT (expiración 8 horas), bcrypt, autorización por rol en backend y PrivateRoute/AdminRoute en frontend.

## Estructura de carpetas

```text
altuna-facundo-olivares-francisco/
├── backend/
│   ├── api/controllers/       Controladores REST
│   ├── api/routes/            Endpoints de recursos y BackOffice
│   ├── config/                Cliente MongoDB
│   ├── data/                  Catálogo inicial de videojuegos
│   ├── middleware/            JWT y roles administrativos
│   ├── scripts/               Seed y configuración del admin
│   ├── services/              Operaciones con colecciones
│   ├── tests/                 Pruebas de validación
│   ├── utils/                 Validación de datos
│   ├── app.js                 Configuración de Express
│   ├── main.js                Inicio del servidor
│   ├── .env.example           Plantilla de configuración
│   └── package.json
├── frontend/
│   ├── src/components/        Layout, Protected, AdminRoute
│   ├── src/context/           AuthContext: sesión y estado
│   ├── src/pages/             Vistas públicas y de administración
│   ├── src/services/          Funciones fetch de API
│   ├── src/utils/             Validaciones de formulario
│   ├── src/style.css          Estilos y media queries
│   ├── .env.example           Plantilla de frontend
│   ├── vite.config.js         Dev server y proxy API
│   └── package.json
└── README.md
```

## Requisitos para ejecutarlo

1. Node.js 22 o superior, npm y conexión a internet.
2. MongoDB Atlas con un clúster activo, usuario de base de datos e IP autorizada en Network Access.
3. Dos terminales (backend y frontend). **No hacen falta Laragon, XAMPP ni Supabase.**

## Instalación y ejecución local

### 1. Backend

Abrir una terminal en `backend`, e instalar dependencias:

```bash
cd backend
npm install
```

Crear `backend/.env` copiando `backend/.env.example` y reemplazar por valores reales:

```dotenv
MONGO_URI=mongodb+srv://USUARIO:CONTRASENA@CLUSTER.mongodb.net/
MONGO_DB=videojuegos_final
JWT_SECRET=UNA_CLAVE_ALEATORIA_DE_AL_MENOS_32_CARACTERES
PORT=3333
FRONTEND_URL=http://localhost:5173
```

La contraseña de MongoDB debe estar codificada para URL cuando tenga caracteres reservados (`@`, `#`, etc.). `MONGO_DB` determina la base de datos utilizada y puede ajustarse a una base existente del segundo parcial. Para generar el secreto JWT:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Ejecutar el seed **una vez**, si la colección no está cargada (el script no duplica videojuegos que tengan igual nombre):

```bash
npm run seed
```

Iniciar el backend:

```bash
npm run dev
```

La API funciona en `http://localhost:3333`, con comprobación en `http://localhost:3333/api/health`.

### 2. Frontend

En **otra terminal**, ejecutar:

```bash
cd frontend
npm install
npm run dev
```

Abrir `http://localhost:5173`. Vite redirige las llamadas `/api` a `http://localhost:3333` en desarrollo. **No hay que poner la URI ni credenciales de MongoDB en el frontend.**

### 3. Crear administrador

1. Registrarse normalmente en la web con una cuenta propia (las cuentas nuevas tienen rol `usuario`).
2. En una terminal dentro de `backend` ejecutar:

```bash
npm run admin -- correo-registrado@ejemplo.com
```

3. Cerrar sesión y volver a iniciarla. Aparece la opción **Administración** en la navegación; entrar a `/admin`.

Esto evita que cualquier persona se asigne el rol `admin` desde el registro público. **No se incluye usuario o contraseña administrativa real en este repositorio.**

## Funcionalidades principales

### FrontOffice (público)

- Catálogo de videojuegos con portada, ficha de detalle, enlaces oficiales y filtros por género, nombre y plataforma.
- Listado de jugadores.
- Registro e inicio de sesión. Manejo de sesión con Context API y JWT.
- Página de error para rutas inexistentes, diseño responsive con menú hamburguesa y mensajes de estado.

### BackOffice (solo administradores)

- Panel `/admin` con resumen de cantidad de usuarios, videojuegos activos y jugadores.
- CRUD completo de videojuegos: alta, listado, edición y baja lógica (no borra físicamente el documento).
- CRUD completo de jugadores: alta, listado, edición y eliminación.
- CRUD de usuarios: alta, listado, edición (nombre, email, rol y cambio de contraseña opcional) y eliminación.
- Se impide eliminar o quitar el rol admin a la cuenta administradora que está operando.
- Formularios con feedback, validaciones y estados de carga.

### Roles y seguridad

- **Invitado:** consulta el FrontOffice, sin acceso a funciones de edición.
- **Usuario:** puede ingresar con su cuenta, pero no gestionar los contenidos.
- **Administrador:** puede gestionar contenidos y usuarios desde el BackOffice.
- Rutas protegidas en React (`Protected`, `AdminRoute`) y controles independientes en Express (`requireAuth`, `requireAdmin`). El servidor comprueba el rol de MongoDB al autorizar cada petición: ocultar botones no es una medida de seguridad.
- Contraseñas hasheadas con bcrypt; respuestas de usuarios nunca contienen `passwordHash`.

## Rutas API REST

| Método | URI | Permiso | Acción |
|---|---|---|---|
| GET | `/api/health` | Público | Comprobar backend |
| POST | `/api/auth/registro` | Público | Registrar cuenta |
| POST | `/api/auth/login` | Público | Obtener JWT |
| GET | `/api/auth/yo` | Autenticado | Consultar sesión |
| GET | `/api/videojuegos` | Público | Listar y filtrar videojuegos |
| GET | `/api/videojuegos/:id` | Público | Ver videojuego |
| POST | `/api/videojuegos` | Admin | Crear videojuego |
| PUT | `/api/videojuegos/:id` | Admin | Modificar videojuego |
| DELETE | `/api/videojuegos/:id` | Admin | Baja lógica |
| GET | `/api/jugadores` | Público | Listar jugadores |
| GET | `/api/jugadores/:id` | Público | Ver jugador |
| POST | `/api/jugadores` | Admin | Crear jugador |
| PUT | `/api/jugadores/:id` | Admin | Modificar jugador |
| DELETE | `/api/jugadores/:id` | Admin | Eliminar jugador |
| GET | `/api/admin/resumen` | Admin | Estadísticas |
| GET | `/api/admin/usuarios` | Admin | Listar usuarios |
| POST | `/api/admin/usuarios` | Admin | Crear usuario |
| PUT | `/api/admin/usuarios/:id` | Admin | Modificar usuario |
| DELETE | `/api/admin/usuarios/:id` | Admin | Eliminar usuario |

El token se envía en `Authorization: Bearer <token>`. Respuestas JSON; códigos HTTP como 200, 201, 204, 400, 401, 403, 404 y 409.

## Pruebas

En `backend`:

```bash
npm run check
```

En `frontend`:

```bash
npm run build
```

**Pruebas manuales:** registro válido e inválido, login correcto e incorrecto, rutas protegidas sin iniciar sesión, rechazo 403 para un usuario común que envía POST/PUT/DELETE a la API, alta/edición/eliminación de videojuegos y jugadores como administrador, alta/edición/eliminación de usuarios (sin eliminar la propia cuenta), persistencia en Atlas, actualización de la página, filtro combinado y responsive móvil.

## Publicación en internet — requisito del final

El proyecto está preparado para un despliegue con dos servicios: **API Node.js** y **frontend estático React**. El despliegue **no se realiza automáticamente** al descargar este ZIP: hay que configurar una cuenta de hosting y cargar los secretos.

**Ejemplo con un host Node.js para la API (p. ej., Render, si ofrece instancia gratuita vigente):**

1. Subir este repositorio a GitHub **sin archivos `.env`**.
2. Crear un servicio web Node, directorio raíz `backend`, comando de build `npm ci`, comando de inicio `npm start`.
3. Agregar a las variables del host `MONGO_URI`, `MONGO_DB`, `JWT_SECRET`, `FRONTEND_URL`. El host establece `PORT` si es necesario. Activar MongoDB Atlas y permitir las IP de origen del host según su configuración de red.
4. Visitar `https://URL-DEL-BACKEND/api/health` y comprobar la respuesta.

**Ejemplo con un host de sitios estáticos (p. ej., Netlify o Vercel):**

1. Crear un sitio con directorio raíz `frontend`, build `npm ci && npm run build`, salida `dist`.
2. Definir antes del build la variable `VITE_API_URL=https://URL-DEL-BACKEND` **sin `/api` al final**. `frontend/public/_redirects` permite rutas SPA en hosts compatibles; también se incluye `frontend/vercel.json`.
3. Establecer `FRONTEND_URL=https://URL-DEL-FRONTEND` en el host del backend, sin barra final, y reiniciar API.
4. Verificar registro, JWT, CRUD administrativo y acceso directo a `/admin` desde internet.

**Para entregar:** agregar al final del README los enlaces reales del frontend público y de la API, una vez publicados. Los enlaces no pueden inventarse sin crear los servicios.

- FrontOffice publicado: **PENDIENTE DE DESPLIEGUE**
- API publicada: **PENDIENTE DE DESPLIEGUE**

## Entrega

Comprimir `frontend/`, `backend/` y este `README.md` en `altuna-facundo-olivares-francisco.zip`. Incluir `package.json` y archivos de bloqueo. Excluir `node_modules`, `dist`, contraseñas y `.env` reales; los `.env` se entregan **por separado y en un canal privado autorizado** si el profesor los solicita. No usar credenciales expuestas anteriormente: cambiarlas en MongoDB Atlas y actualizar la configuración.

## Decisiones técnicas

- **MongoDB:** colecciones `usuarios`, `videojuegos`, `jugadores`; los usuarios tienen `rol`, un índice único en `email` y `passwordHash` en lugar de contraseña en claro.
- **CRUD:** controlador → servicio → MongoDB. Las rutas definen permisos y las vistas React consumen los recursos desde `src/services/api.js`.
- **JWT y roles:** `AuthContext` conserva el token durante la pestaña en `sessionStorage` y valida `/auth/yo`; el servidor verifica cada token con un secreto de al menos 32 caracteres.
- **FrontOffice / BackOffice:** división de rutas con componentes reutilizables y control de acceso del lado del servidor.
- **UX:** indicadores de carga, mensajes de error y diseño adaptativo. Los componentes del frontend son funcionales.
