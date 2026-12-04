# Aula Virtual — Gestión académica con Node.js y MongoDB

Aplicación web de gestión académica con autenticación y roles. Permite administrar usuarios y asignaturas, importar datos desde CSV, compartir software por asignatura, recibir sugerencias y enviar notificaciones por correo.

## Funcionalidades

- Registro e inicio de sesión con Passport Local y sesiones.
- Roles de **Administrador**, **Profesor** y **Alumno**.
- CRUD de usuarios y asignaturas.
- Importación masiva de usuarios y asignaturas desde archivos CSV.
- Aula virtual con asignaturas y software asociado.
- Subida, descarga, edición y borrado de software.
- Buzón de sugerencias.
- Notificaciones por correo al modificar asignaturas o software.
- Vistas EJS con partials y mensajes flash.

## Stack

- **Node.js**
- **Express 4**
- **EJS**
- **MongoDB + Mongoose**
- **Passport Local**
- **express-session** y **connect-flash**
- **express-fileupload**
- **csv-parser**
- **Nodemailer**
- **bcrypt-nodejs**
- **SweetAlert**

## Estructura del proyecto

```text
proyecto_acceso_a_datos_11/
├── app.js                     # Configuración de Express
├── bin/
│   └── www                    # Arranque del servidor
├── database.js                # Conexión a MongoDB mediante variables de entorno
├── models/                    # Modelos de Mongoose
├── passport/
│   └── local-auth.js          # Estrategias de registro e inicio de sesión
├── public/                    # CSS, imágenes y JavaScript del cliente
├── routes/                    # Rutas de usuarios, asignaturas y aula virtual
├── services/
│   └── mailer.js              # Envío de correo (configuración por entorno)
├── views/                     # Vistas EJS
├── files/                     # Archivos subidos (ignorados en Git)
│   ├── users/
│   ├── asignaturas/
│   └── softwares/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Requisitos

- Node.js 18 o superior.
- npm.
- MongoDB local o MongoDB Atlas.
- Una cuenta SMTP si se quieren enviar correos (por ejemplo, Gmail con contraseña de aplicación).

## Variables de entorno

Crea un archivo `.env` a partir de `.env.example`:

```bash
cp .env.example .env
```

| Variable | Descripción | Ejemplo |
|---|---|---|
| `MONGODB_URI` | URI de conexión a MongoDB | `mongodb://localhost:27017/aula-virtual` |
| `PORT` | Puerto del servidor (opcional) | `3000` |
| `SESSION_SECRET` | Clave para firmar la sesión | `una-clave-larga-y-aleatoria` |
| `MAIL_HOST` | Servidor SMTP | `smtp.gmail.com` |
| `MAIL_PORT` | Puerto SMTP | `465` |
| `MAIL_SECURE` | Usar TLS | `true` |
| `MAIL_USER` | Usuario SMTP | `tu-correo@gmail.com` |
| `MAIL_PASS` | Contraseña o contraseña de aplicación | `tu-app-password` |
| `MAIL_FROM` | Remitente de los correos | `tu-correo@gmail.com` |

> `.env` está excluido por `.gitignore`. No subas credenciales reales al repositorio.

## Instalación y ejecución

```bash
npm install
cp .env.example .env
# Edita .env con tus credenciales
npm start
```

Para desarrollo con recarga automática:

```bash
npm run dev
```

El servidor queda disponible en `http://localhost:3000` por defecto.

## Roles

- **Administrador:** gestiona usuarios, asignaturas y software.
- **Profesor:** consulta asignaturas y gestiona el software de sus asignaturas.
- **Alumno:** consulta el aula virtual, descarga software y envía sugerencias.

## Rutas principales

### Autenticación y usuarios

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/` | Página de inicio de sesión |
| `GET` | `/signin` | Página de inicio de sesión |
| `POST` | `/signin` | Inicia sesión |
| `GET` | `/signup` | Página de registro |
| `POST` | `/signup` | Registra un usuario |
| `GET` | `/logout` | Cierra la sesión |
| `GET` | `/profile` | Perfil del usuario autenticado |
| `GET` | `/usuarios` | Lista de usuarios (administrador) |
| `GET` | `/usuarios/addusuarios` | Formulario de alta de usuario |
| `POST` | `/usuarios/add` | Crea un usuario |
| `POST` | `/usuarios/addUserCSV` | Importa usuarios desde CSV |
| `GET` | `/usuarios/editusu/:id` | Formulario de edición de usuario |
| `POST` | `/usuarios/editusu/:id` | Actualiza un usuario |
| `GET` | `/usuarios/delete/:id` | Borra un usuario |

### Asignaturas

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/asignaturas` | Lista de asignaturas |
| `GET` | `/asignaturas/search` | Busca asignaturas |
| `GET` | `/asignaturas/addasignaturas` | Formulario de alta de asignatura |
| `POST` | `/asignaturas/add` | Crea una asignatura |
| `POST` | `/asignaturas/addAsignaturaCSV` | Importa asignaturas desde CSV |
| `GET` | `/asignaturas/edit/:id` | Formulario de edición |
| `POST` | `/asignaturas/edit/:id` | Actualiza una asignatura |
| `GET` | `/asignaturas/delete/:id` | Borra una asignatura |

### Aula virtual y software

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/aulavirtual` | Aula virtual con las asignaturas |
| `GET` | `/miasignatura/:id` | Detalle de una asignatura |
| `GET` | `/miasignatura/download/:id/:software` | Descarga un archivo |
| `GET` | `/miasignatura/addsoftware/:id` | Formulario para añadir software |
| `POST` | `/miasignatura/addsoftware/:id` | Añade software |
| `POST` | `/miasignatura/addsoftware/upload/:id` | Sube un archivo de software |
| `GET` | `/miasignatura/editsoftware/:id/:index` | Formulario de edición de software |
| `POST` | `/miasignatura/editsoftware/:id/:index` | Actualiza software |
| `POST` | `/miasignatura/editsoftware/upload/:id/:index` | Sube una nueva versión |
| `GET` | `/miasignatura/softwaredelete/:id/:index` | Borra software |
| `GET` | `/buzon` | Buzón de sugerencias |
| `POST` | `/sugerencia` | Envía una sugerencia |

## Formato de los CSV

Los archivos se importan con separador `;`.

Usuarios (`files/users/*.csv`):

```csv
nombre;apellidos;rol;email;password;asignaturas
luis;García;Alumno;luis@example.com;mi-password;ID_ASIGNATURA_1,ID_ASIGNATURA_2
```

Asignaturas (`files/asignaturas/*.csv`):

```csv
nombre;planEstudios;cuatrimestre;curso
Programación;Grado;1;1
```

## Archivos subidos y privacidad

Las carpetas `files/users`, `files/asignaturas` y `files/softwares` están ignoradas en Git. Solo se versionan sus `.gitkeep` para conservar la estructura. Los archivos de ejemplo y los CSV con datos personales se han retirado del repositorio y de todo el historial de Git.

## Seguridad

- **No se incluyen credenciales en el código.** La conexión a MongoDB se configura con `MONGODB_URI` y el correo con `MAIL_USER`/`MAIL_PASS`.
- `keys.js` se ha eliminado; ya no contiene la URI de MongoDB.
- El mailer se ha movido de `public/javascripts/` a `services/mailer.js` para que no se sirva como archivo estático.
- El secreto de sesión se lee de `SESSION_SECRET`.
- `.env`, claves y archivos subidos están excluidos por `.gitignore`.
- Las subidas están limitadas a 10 MB.
- **Historial de Git limpio:** se han eliminado `keys.js`, `mail.js`, `node_modules` y los archivos subidos de todos los commits mediante reescritura del historial.
- **Pendiente:** añadir CSRF, `helmet`, rate limiting, validación de tipos de archivo, sustituir `bcrypt-nodejs` por `bcryptjs`/`argon2` y separar la lógica en controladores y servicios.

> **Importante:** aunque los secretos ya no estén en el historial, estuvieron expuestos. Rota la contraseña de MongoDB Atlas y la contraseña de aplicación de Gmail usadas anteriormente.

## Roadmap

- Añadir CSRF y `helmet`.
- Validar tipo y tamaño de los archivos subidos.
- Sustituir `bcrypt-nodejs` por `bcryptjs` o `argon2`.
- Mover la lógica de negocio a controladores y servicios.
- Añadir tests de integración.
- Añadir paginación y búsquedas más eficientes.
- Documentar la API con OpenAPI si se separa el frontend.

## Licencia

ISC.
