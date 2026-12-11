# TU VIDEOJUEGO

## Final — Aplicaciones Híbridas

**Escuela:** Escuela de Arte y Diseño Multimedial Da Vinci  
**Materia:** Aplicaciones Híbridas  
**Instancia:** Examen Final  
**Año:** 2026

**Integrantes:**
- Facundo Altuna
- Francisco Olivares

---

## 1. Descripción del proyecto

**Tu Videojuego** es una aplicación web Full Stack desarrollada utilizando el stack MERN (MongoDB, Express, React y Node.js).

El objetivo del proyecto es ofrecer una plataforma donde los usuarios puedan explorar un catálogo de videojuegos, conocer sus características y consultar información sobre jugadores.

La aplicación cuenta con un área pública (FrontOffice) y un panel de administración (BackOffice), permitiendo gestionar los contenidos mediante operaciones CRUD.

El proyecto fue desarrollado a partir del segundo parcial de la materia, incorporando nuevas funcionalidades, roles de usuario, rutas protegidas y despliegue en internet.

## 2. Tecnologías utilizadas

### Backend

- **Node.js:** entorno de ejecución de JavaScript del lado del servidor.
- **Express.js:** framework utilizado para desarrollar la API REST.
- **MongoDB Atlas:** base de datos NoSQL alojada en la nube.
- **JWT:** sistema de autenticación mediante tokens.
- **bcrypt:** protección de las contraseñas mediante hashing.

### Frontend

- **React.js:** biblioteca utilizada para construir la interfaz.
- **Vite:** herramienta de desarrollo y compilación.
- **React Router:** navegación entre las diferentes páginas.
- **Context API:** administración del estado global de autenticación.
- **React Hooks:** manejo de estados, efectos y funcionalidades de los componentes.
- **CSS:** diseño visual y adaptación responsive.

### Despliegue

- **GitHub:** repositorio del código fuente.
- **Render:** alojamiento del backend.
- **Vercel:** alojamiento del frontend.
- **MongoDB Atlas:** alojamiento de la base de datos.

## 3. Funcionalidades implementadas

### FrontOffice — Área pública

- Visualización del catálogo de videojuegos.
- Consulta de información y detalles de cada videojuego.
- Búsqueda de videojuegos por nombre.
- Filtrado por género y plataforma.
- Visualización de jugadores.
- Registro de usuarios.
- Inicio y cierre de sesión.
- Navegación entre páginas.
- Interfaz responsive para computadoras, tablets y celulares.

### BackOffice — Administración

- Panel de administración exclusivo para administradores.
- Gestión de videojuegos.
- Gestión de jugadores.
- Gestión de usuarios.
- Creación, consulta, modificación y eliminación de registros.
- Control de acceso mediante roles.
- Protección de rutas privadas.
- Validación de los datos ingresados.

## 4. Entidades del sistema

La aplicación utiliza tres entidades principales almacenadas en MongoDB:

**Usuarios:** representan las cuentas registradas, sus datos y permisos de acceso.

**Videojuegos:** contienen la información de los videojuegos disponibles en el catálogo.

**Jugadores:** representan los perfiles de jugadores administrados en la plataforma.

El sistema permite realizar operaciones CRUD sobre estas entidades según los permisos correspondientes.

## 5. Estructura del proyecto

```text
final-videojuegos/
│
├── backend/
│   ├── api/
│   │   ├── controllers/
│   │   └── routes/
│   ├── config/
│   ├── data/
│   ├── middleware/
│   ├── scripts/
│   ├── services/
│   ├── tests/
│   ├── utils/
│   ├── app.js
│   ├── main.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

El frontend y el backend se encuentran separados para mantener una organización clara y facilitar el mantenimiento de la aplicación.

## 6. Instalación del proyecto

### Requisitos previos

Para ejecutar el proyecto localmente se necesita:

- Node.js y npm instalados.
- Visual Studio Code u otro editor.
- Acceso a MongoDB Atlas.
- Una conexión a internet para acceder a la base de datos.

### Paso 1. Obtener el proyecto

Clonar el repositorio:

```bash
git clone https://github.com/franciscoolivares123/altuna-facundo-olivares-francisco.git
```

Ingresar a la carpeta:

```bash
cd altuna-facundo-olivares-francisco
```

### Paso 2. Configurar el backend

Ingresar a la carpeta del backend:

```bash
cd backend
```

Instalar las dependencias:

```bash
npm install
```

Crear un archivo `.env` tomando como referencia `.env.example`.

Configurar las siguientes variables:

```env
MONGO_URI=mongodb+srv://USUARIO:CONTRASEÑA@CLUSTER.mongodb.net/
MONGO_DB=NOMBRE_BASE_DE_DATOS
JWT_SECRET=CLAVE_SECRETA_SEGURA
PORT=3333
FRONTEND_URL=http://localhost:5173
```

Las credenciales deben corresponder a una base de datos MongoDB Atlas accesible para el proyecto.

El archivo `.env` real no se incluye en el repositorio público por motivos de seguridad.

### Paso 3. Iniciar el backend

Desde la carpeta `backend` ejecutar:

```bash
npm run dev
```

El servidor se inicia localmente en:

http://localhost:3333

Para comprobar el funcionamiento de la API:

http://localhost:3333/api/health

### Paso 4. Configurar el frontend

Abrir otra terminal y acceder a la carpeta `frontend`:

```bash
cd frontend
```

Instalar las dependencias:

```bash
npm install
```

Crear el archivo `.env` del frontend, si es necesario, tomando como referencia `.env.example`.

La variable de conexión a la API para producción es:

```env
VITE_API_URL=https://altuna-facundo-olivares-francisco.onrender.com
```

### Paso 5. Iniciar el frontend

Ejecutar:

```bash
npm run dev
```

Abrir en el navegador:

http://localhost:5173

El frontend se comunica con la API REST para obtener y modificar los datos almacenados en MongoDB.

## 7. Carga inicial de datos

El proyecto dispone de un script para cargar videojuegos iniciales.

Desde la carpeta `backend` ejecutar:

```bash
npm run seed
```

Este procedimiento debe ejecutarse únicamente cuando sea necesario inicializar los datos. No es necesario repetirlo si la base ya contiene los registros.

## 8. Autenticación y seguridad

La aplicación implementa autenticación mediante JSON Web Tokens (JWT).

El funcionamiento general es el siguiente:

1. El usuario se registra mediante un formulario.
2. Su contraseña se almacena protegida mediante hashing.
3. El usuario inicia sesión con sus credenciales.
4. El backend valida la información y genera un JWT.
5. El frontend utiliza el token para realizar las solicitudes que requieren autenticación.
6. El backend comprueba el token y los permisos correspondientes.

Las rutas de administración se encuentran protegidas para impedir operaciones no autorizadas.

La aplicación diferencia entre usuarios comunes y administradores.

## 9. Administrador

Para acceder al BackOffice es necesario contar con una cuenta registrada con permisos de administrador.

El proyecto dispone de un comando para asignar este rol a un usuario existente.

Desde la carpeta `backend`:

```bash
npm run admin -- correo@ejemplo.com
```

Se debe reemplazar el correo de ejemplo por el correo de una cuenta registrada.

Después de actualizar el rol, el usuario debe cerrar sesión e iniciarla nuevamente.

El panel de administración se encuentra disponible en:

```text
/admin
```

Solo los usuarios autorizados pueden acceder a sus funcionalidades.

## 10. API REST

El backend utiliza una API REST para comunicar el frontend con la base de datos.

Los recursos principales del sistema son:

- Autenticación de usuarios.
- Gestión de usuarios.
- Gestión de videojuegos.
- Gestión de jugadores.
- Administración.

Las operaciones CRUD utilizan los métodos HTTP correspondientes:

| Método | Operación |
|---|---|
| GET | Consultar información |
| POST | Crear un registro |
| PUT / PATCH | Modificar un registro |
| DELETE | Eliminar un registro |

Las rutas se organizan mediante routers, controladores y servicios, utilizando middlewares para validar la autenticación y los permisos.

## 11. React y manejo del estado

El frontend utiliza componentes funcionales de React y hooks.

La navegación entre las diferentes páginas se implementa con React Router.

La autenticación se administra mediante Context API, permitiendo compartir la información del usuario entre componentes.

Se utilizan componentes para controlar el acceso a las rutas privadas y a las páginas de administración.

La lógica de comunicación con la API se encuentra separada de las vistas, mejorando la organización y el mantenimiento del código.

## 12. Validaciones

Se implementan validaciones tanto en el frontend como en el backend.

Entre ellas:

- Control de campos obligatorios.
- Validación de los datos ingresados.
- Verificación de credenciales.
- Control de permisos.
- Prevención de operaciones no autorizadas.
- Manejo y visualización de errores.

Las validaciones del backend permiten proteger la integridad de los datos independientemente de la interfaz del usuario.

## 13. Diseño responsive

La aplicación está desarrollada con un diseño adaptable a diferentes tamaños de pantalla.

Se utilizan CSS y media queries para organizar el contenido en computadoras, tablets y dispositivos móviles.

El diseño incluye tarjetas de videojuegos, formularios, botones, filtros y un menú de navegación adaptable.

## 14. Despliegue público

El proyecto se encuentra publicado en internet mediante servicios de alojamiento gratuitos.

### Frontend — Vercel

https://altuna-facundo-olivares-francisco-aabu6qa0m.vercel.app

### Backend — Render

https://altuna-facundo-olivares-francisco.onrender.com

### Estado de la API

https://altuna-facundo-olivares-francisco.onrender.com/api/health

### Repositorio GitHub

https://github.com/franciscoolivares123/altuna-facundo-olivares-francisco

La base de datos se encuentra alojada en MongoDB Atlas.

**Nota:** el backend utiliza el plan gratuito de Render, por lo que puede experimentar demoras en la primera solicitud después de un período de inactividad.

## 15. Pruebas realizadas

Durante el desarrollo se comprobó el funcionamiento de:

- Conexión con MongoDB Atlas.
- Visualización de videojuegos.
- Registro e inicio de sesión.
- Persistencia de los usuarios.
- Autenticación mediante JWT.
- Acceso al panel de administración.
- Operaciones CRUD.
- Navegación entre páginas.
- Funcionamiento del frontend y backend publicados.

También se verificó que los datos de los usuarios y los permisos administrativos permanecen almacenados en MongoDB.

## 16. Consideraciones de seguridad

Los archivos `.env` contienen información privada y no deben publicarse en repositorios.

El proyecto utiliza archivos `.env.example` para documentar las variables necesarias sin revelar contraseñas.

Las credenciales utilizadas en producción se configuran directamente en los servicios de alojamiento correspondientes.

## 17. Conclusión

**Tu Videojuego** es una aplicación Full Stack desarrollada con el stack MERN, que integra un catálogo público de videojuegos con un sistema de administración.

El proyecto incorpora autenticación JWT, gestión de usuarios, operaciones CRUD, rutas protegidas, validaciones y conexión con MongoDB Atlas.

La separación entre frontend y backend permite organizar el código y mantener responsabilidades independientes.

Finalmente, el despliegue en Vercel y Render permite acceder a la aplicación desde internet sin necesidad de ejecutarla localmente.

---

**Integrantes:** Facundo Altuna y Francisco Olivares  
**Materia:** Aplicaciones Híbridas  
**Instancia:** Examen Final  
**Año:** 2026
