# SoftBecX Shield — Frontend

**Plataforma inteligente para la detección y prevención de fraudes digitales.**

SoftBecX Shield es una aplicación web orientada a la ciberseguridad empresarial. Su propósito es facilitar la identificación de posibles amenazas digitales, el registro y seguimiento de incidentes, el análisis de riesgos y la consulta de recomendaciones preventivas.

La plataforma ofrece una interfaz centralizada para gestionar información relacionada con incidentes de seguridad y apoyar la prevención de fraudes digitales.

**Eslogan:** Inteligencia que protege tu mundo digital.

## 1. Objetivo del proyecto

Desarrollar una plataforma web que permita gestionar incidentes de seguridad digital, consultar análisis de riesgo y visualizar recomendaciones que ayuden a prevenir posibles fraudes, ataques de phishing y otras amenazas informáticas.

## 2. Funcionalidades implementadas

Actualmente, el frontend cuenta con las siguientes funcionalidades:

- **Panel principal:** visualización de indicadores y accesos a los módulos de la plataforma.
- **Centro de alertas:** consulta, búsqueda y filtrado de incidentes registrados.
- **Gestión de incidentes:** registro, consulta, actualización de estado y eliminación mediante la API REST.
- **Análisis de riesgo:** visualización del puntaje, nivel de riesgo, método de análisis y explicación.
- **Recomendaciones de seguridad:** consulta de recomendaciones relacionadas con los análisis de riesgo.
- **Detalle de incidentes:** presentación organizada de la información del incidente, su análisis y recomendaciones.
- **Seguimiento:** selección y consulta de incidentes para facilitar su seguimiento desde la interfaz.
- **Autenticación:** inicio de sesión integrado con el backend mediante tokens JWT.
- **Gestión de usuarios:** interfaz para el registro de cuentas de clientes mediante permisos administrativos.
- **Control de acceso:** protección de páginas según el estado de autenticación y el rol del usuario.
- **Cierre de sesión:** finalización de la sesión y eliminación del token de acceso de la memoria de la aplicación.

## 3. Tecnologías utilizadas

| Tecnología | Utilización |
|---|---|
| React 19 | Construcción de la interfaz mediante componentes reutilizables. |
| JavaScript | Implementación de la lógica de la aplicación. |
| Vite | Entorno de desarrollo y construcción del frontend. |
| HTML5 | Estructura de la aplicación. |
| CSS3 | Diseño visual y adaptación a diferentes pantallas. |
| Axios | Comunicación HTTP con el backend. |
| React Router DOM | Navegación entre páginas y protección de rutas. |
| Context API | Gestión del estado global de autenticación y seguimiento. |
| localStorage | Persistencia local de los incidentes seleccionados para seguimiento. |
| Git y GitHub | Control de versiones y almacenamiento del código fuente. |

## 4. Arquitectura del proyecto

SoftBecX Shield utiliza una arquitectura Full Stack compuesta por tres elementos principales:

- **Frontend:** aplicación web desarrollada con React y Vite.
- **Backend:** API REST desarrollada con Java y Spring Boot.
- **Base de datos:** MySQL para la persistencia de la información.

El frontend consume los servicios del backend mediante solicitudes HTTP utilizando Axios.

La comunicación se centraliza en un servicio API que permite configurar la dirección del backend y enviar automáticamente el token JWT cuando el usuario está autenticado.

## 5. Requisitos previos

Para ejecutar el frontend se necesita:

- Node.js.
- npm, incluido con Node.js.
- Visual Studio Code u otro editor de código (opcional).
- Acceso al repositorio del proyecto.

Para utilizar las funcionalidades que consultan información real también se necesita:

- Backend SoftBecX Shield ejecutándose con Spring Boot.
- Base de datos MySQL configurada y disponible.
- Conexión entre el backend y la base de datos.
- Configuración CORS que permita las solicitudes desde el frontend.

## 6. Instalación y ejecución

### 6.1. Clonar el repositorio

```bash
git clone https://github.com/andressfbecerra/softbecx-shield-frontend.git
```

### 6.2. Ingresar a la carpeta

```bash
cd softbecx-shield-frontend
```

### 6.3. Instalar las dependencias

```bash
npm install
```

### 6.4. Configurar la dirección del backend

El frontend permite configurar la dirección de la API mediante la variable de entorno `VITE_API_URL`.

Para utilizar el backend local, puede crearse un archivo `.env` en la raíz del frontend con:

```env
VITE_API_URL=http://localhost:8080/api
```

Si no se define esta variable, la aplicación utiliza esa misma dirección como valor predeterminado.

No se deben incluir contraseñas, claves JWT ni otros secretos en las variables `VITE_*`, porque estas pueden quedar expuestas en el código que recibe el navegador.

### 6.5. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Vite mostrará en la terminal la dirección local para abrir la aplicación en el navegador. Normalmente es:

`http://localhost:5173`

## 7. Conexión con el backend

La comunicación con la API REST se centraliza en:

`src/services/api.js`

Este servicio utiliza Axios y configura:

- Dirección base mediante `VITE_API_URL`.
- Tiempo máximo de espera de las solicitudes.
- Encabezados HTTP para el intercambio de información.
- Interceptor para agregar automáticamente el token JWT cuando existe una sesión autenticada.

Entre los recursos utilizados por el frontend se encuentran:

| Recurso | Función |
|---|---|
| `/auth/login` | Autenticación de usuarios. |
| `/usuarios` | Gestión administrativa de usuarios. |
| `/incidentes` | Consulta y gestión de incidentes. |
| `/analisis-riesgo` | Consulta y ejecución de análisis de riesgo. |
| `/recomendaciones` | Consulta de recomendaciones de seguridad. |

El funcionamiento de las operaciones conectadas a la API depende de la disponibilidad del backend y de la base de datos.

## 8. Autenticación y control de acceso

El frontend implementa un sistema de autenticación integrado con Spring Security y JWT.

El proceso funciona de la siguiente manera:

1. El usuario ingresa sus credenciales en la pantalla de inicio de sesión.
2. El frontend envía los datos al endpoint `/api/auth/login`.
3. El backend valida las credenciales y devuelve un token JWT junto con la información del usuario.
4. El frontend conserva el token en memoria mediante `authSession.js`.
5. Axios incorpora el token en las solicitudes protegidas mediante la cabecera `Authorization: Bearer`.
6. Las rutas protegidas verifican la autenticación y los permisos correspondientes.

### Gestión de la sesión

- El token de acceso se conserva en memoria JavaScript, no en `localStorage`.
- La duración del token es de 15 minutos.
- La aplicación cierra automáticamente la sesión cuando el token expira.
- Una respuesta HTTP `401 Unauthorized` puede provocar el cierre de sesión.
- No se implementa renovación automática mediante refresh token.

### Protección de rutas

El frontend utiliza componentes para controlar el acceso a las páginas:

- `ProtectedRoute.jsx`: restringe el acceso a usuarios que no han iniciado sesión.
- `GuestRoute.jsx`: controla el acceso a páginas destinadas a usuarios no autenticados.

La autorización definitiva de las operaciones también se valida en el backend.

## 9. Seguimiento de incidentes

El módulo de seguimiento utiliza Context API para compartir la información seleccionada entre diferentes componentes.

Los incidentes agregados al seguimiento se conservan en el almacenamiento local del navegador mediante `localStorage`, utilizando la clave:

`softbecx-seguimiento`

Esta información es independiente de la persistencia de incidentes en MySQL y no reemplaza los registros almacenados en el backend.

## 10. Estructura principal del frontend

```text
softbecx-frontend/
│
├── public/
│   ├── img/
│   │   └── panel/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   │
│   ├── components/
│   │   ├── AlertaCard.jsx
│   │   ├── GuestRoute.jsx
│   │   ├── Header.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── AuthProvider.jsx
│   │   ├── SeguimientoContext.jsx
│   │   ├── SeguimientoProvider.jsx
│   │   └── useSeguimiento.js
│   │
│   ├── pages/
│   │   ├── AlertasPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── Login.css
│   │   ├── RegistroPage.jsx
│   │   ├── Registro.css
│   │   ├── RecuperarContrasenaPage.jsx
│   │   ├── RecuperarContrasena.css
│   │   ├── MantenimientoPage.jsx
│   │   ├── Mantenimiento.css
│   │   ├── PanelPage.jsx
│   │   ├── PanelPage.css
│   │   ├── ReportarIncidentePage.jsx
│   │   ├── SeguimientoPage.jsx
│   │   └── Seguimiento.css
│   │
│   ├── services/
│   │   ├── api.js
│   │   └── authSession.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── Dockerfile
├── nginx.conf
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### Descripción de las carpetas

- `components/`: componentes reutilizables y protección de rutas.
- `context/`: gestión global de autenticación y seguimiento.
- `pages/`: páginas y estilos de los módulos de la aplicación.
- `services/`: configuración de Axios y gestión del token de acceso.
- `assets/`: recursos gráficos utilizados por la aplicación.
- `public/`: imágenes e iconos públicos.
- `Dockerfile`: configuración para construir la imagen del frontend.
- `nginx.conf`: configuración del servidor web Nginx y del proxy hacia el backend.

## 11. Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm install` | Instala las dependencias del proyecto. |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Genera la versión de producción. |
| `npm run lint` | Comprueba el código mediante ESLint. |
| `npm run preview` | Permite previsualizar la compilación de producción. |

## 12. Ejecución con Docker

El frontend incluye un `Dockerfile` que utiliza dos etapas:

1. **Construcción:** utiliza Node.js para instalar dependencias y generar la versión de producción con Vite.
2. **Ejecución:** utiliza Nginx para servir los archivos estáticos generados.

La configuración de Nginx permite:

- Servir la aplicación React.
- Gestionar las rutas de navegación del frontend.
- Redirigir las solicitudes `/api/` hacia el servicio backend mediante el nombre del contenedor `backend`.

SoftBecX Shield dispone de una configuración Docker Compose en el directorio raíz del proyecto, que permite ejecutar conjuntamente el frontend, el backend y MySQL.

Desde la carpeta raíz que contiene `docker-compose.yml` y `.env`, ejecuta:

```powershell
docker compose up --build -d
```

Para consultar el estado de los contenedores:

```powershell
docker compose ps
```

Para detener los servicios sin eliminar los datos persistentes:

```powershell
docker compose down
```

## 13. Despliegue

La arquitectura de producción utiliza los siguientes servicios:

- **Vercel:** alojamiento del frontend React.
- **Render:** alojamiento del backend Spring Boot.
- **Railway:** alojamiento de la base de datos MySQL.

La dirección del backend se configura mediante la variable de entorno `VITE_API_URL` en Vercel.

## 14. Consideraciones y limitaciones actuales

SoftBecX Shield se desarrolla como un producto mínimo viable (MVP).

Actualmente deben tenerse en cuenta las siguientes consideraciones:

- El inicio de sesión está integrado con el backend y utiliza autenticación JWT.
- El registro de usuarios está disponible para operaciones administrativas; no es un registro público de autoservicio.
- La recuperación de contraseña continúa siendo una interfaz demostrativa. No envía correos ni modifica contraseñas.
- El token de acceso se almacena en memoria y la sesión termina cuando expira o se recarga la aplicación.
- La información de seguimiento se conserva localmente en el navegador mediante `localStorage`.
- Las operaciones que dependen de la API requieren que el backend y la base de datos estén disponibles.

## 15. Identidad del proyecto

**Marca:** SoftBecX

**Nombre:** SoftBecX Shield

**Eslogan:** Inteligencia que protege tu mundo digital.

**Enfoque:** ciberseguridad empresarial, detección de riesgos digitales y prevención de fraudes.

---

**SoftBecX Shield — Inteligencia que protege tu mundo digital.**