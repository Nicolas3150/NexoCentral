# NexoCentral

Portal interno para centralizar el acceso a los sistemas, servicios y recursos digitales de una organización, con un panel de administración para gestionar los accesos mostrados sin tocar código.

## El problema

En organizaciones con muchos sistemas internos (clínicos, administrativos, de soporte), el personal suele perder tiempo buscando en qué sistema o URL está cada herramienta que necesita, sobre todo si no las usa a diario. Además, agregar, quitar o reordenar esos accesos normalmente implica pedirle el cambio a alguien de sistemas.

## La solución

Un portal centralizado que agrupa los accesos por área (por ejemplo: sistemas del centro, servicios regionales, infraestructura), con:

- Una pantalla principal donde cualquier usuario puede navegar por área y encontrar el acceso que necesita.
- Un panel de administración donde un usuario autorizado puede crear, editar, reordenar y eliminar accesos sin necesidad de modificar código ni pedirle el cambio a otra persona.
- Un directorio de teléfonos internos, organizado por servicio y ubicación.
- Un formulario de mesa de ayuda para pedir soporte técnico sin salir del portal.

## Arquitectura

Aplicación cliente-servidor, dividida en backend y frontend.

### Backend

Desarrollado con Node.js y Express. Sus responsabilidades principales:

- Exponer una API REST para consultar áreas, accesos y teléfonos internos.
- Gestionar la autenticación del panel de administración con JWT (access token + refresh token).
- Realizar las operaciones de alta, edición, reordenamiento y baja de accesos.
- Consultar y actualizar la información en MySQL.

### Frontend

Aplicación React (Vite). Se encarga de:

- Mostrar el portal principal con las áreas y accesos disponibles.
- Ofrecer el panel de administración para gestionar los accesos.
- Mostrar el directorio de teléfonos internos.
- Ofrecer el formulario de mesa de ayuda.

## Demostración

### Portal principal
![Portal principal](docs/screenshots/home.png)

### Panel de administración
![Panel de administración](docs/screenshots/admin.png)

## Autenticación

El panel de administración está protegido con JWT: un access token de corta duración (1 hora) y un refresh token (7 días) guardado en una cookie `httpOnly`. Las rutas de escritura (crear, editar, reordenar, eliminar accesos) requieren un token válido.

### Credenciales de prueba

Al levantar la aplicación por primera vez, se crea automáticamente un usuario administrador de demostración:

- **Usuario:** `admin`
- **Contraseña:** `admin`

Esto es intencional, para que cualquiera que clone el proyecto pueda probar el panel de administración sin pasos adicionales. En un entorno real, esta cuenta se reemplazaría por un alta manual con una contraseña segura.

## Tecnologías

- React (Vite)
- JavaScript
- Node.js
- Express.js
- MySQL
- JSON Web Tokens (JWT)
- Bootstrap / React-Bootstrap

## Ejecución en 1 paso (requiere Docker)

Solo necesitás tener instalado Docker Desktop.

1. Cloná el repositorio:
   ```
   git clone https://github.com/Nicolas3150/NexoCentral.git
   cd NexoCentral
   ```
2. Creá el archivo de variables de entorno a partir del ejemplo:
   ```
   cp Api/.env.example Api/.env
   ```
3. Levantá los servicios:
   ```
   docker compose up --build
   ```
4. Abrí la aplicación en el navegador usando el puerto indicado en `docker-compose.yml`.

La base de datos se inicializa con datos ficticios automáticamente. Para detener la aplicación, presioná `Ctrl+C`; para correrla en segundo plano, usá `docker compose up --build -d` y detenela con `docker compose down`.

## Desarrollo local sin Docker

Docker es el flujo recomendado. Para desarrollar manualmente necesitás Node.js y MySQL:

```
cd Api
npm install
npm run database
npm run dev
```

```
cd Client
npm install
npm run dev
```

Configurá las variables de entorno en `Api/.env` usando `.env.example` como referencia.

## Contexto profesional

Este proyecto está basado en una aplicación que desarrollé durante mi pasantía, donde participé en su diseño, desarrollo e implementación en un entorno institucional real.

Me permitió trabajar de punta a punta en el desarrollo de un panel de administración completo (CRUD con reordenamiento) y en la implementación de autenticación con JWT, access/refresh tokens y cookies seguras.

## Sobre esta versión

Esta es una versión adaptada para portfolio. La aplicación original centralizaba el acceso a sistemas reales de una organización. En esta versión se reemplazaron los datos, configuraciones e infraestructura originales por una implementación independiente y datos ficticios:

- Nombres y descripciones de sistemas, servicios y áreas por información genérica.
- Configuraciones de conexión a la base de datos.
- URLs y servicios internos.
- Información institucional.
- Cualquier credencial o configuración sensible.

La funcionalidad y los principales conceptos técnicos fueron conservados con fines demostrativos.