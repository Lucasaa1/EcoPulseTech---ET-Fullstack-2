# EcoPulseTech

Proyecto desarrollado para el Examen Final Transversal de la asignatura Desarrollo Fullstack II de Duoc UC.

## Descripción

EcoPulseTech es una aplicación web de comercio electrónico orientada a la comercialización de productos tecnológicos sustentables.

El sistema integra una interfaz desarrollada en React con una API REST desarrollada en Spring Boot, utilizando SQLite para la persistencia de datos.

## Integrantes

- José Dolorier
- Fernando Guajardo
- Lucas Saá
- Tomás Seebach

## Tecnologías utilizadas

### Frontend

- React
- React Router
- React-Bootstrap
- JavaScript
- HTML5 y CSS3
- Axios
- Webpack
- Jest
- React Testing Library

### Backend

- Java 17
- Spring Boot
- Spring Data JPA
- Spring Security
- Hibernate
- Lombok
- Maven
- SQLite

### Control de versiones

- Git
- GitHub

## Funcionalidades principales

- Catálogo de productos.
- Carrito de compras.
- Inicio y cierre de sesión.
- Autenticación y autorización por roles.
- Panel de administración.
- Creación, consulta, actualización y eliminación de productos.
- Formulario de contacto.
- Validación de formularios en frontend y backend.
- Persistencia de datos mediante SQLite.
- Diseño responsivo.

## Estructura del repositorio

```text
EcoPulseTech/
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── README.md
├── frontend/
│   ├── src/
│   ├── public/
│   ├── jest-tests/
│   ├── tests/
│   ├── package.json
│   └── README.md
├── .gitignore
└── README.md
```

## Requisitos previos

- Java JDK 17
- Apache Maven
- Node.js 24
- npm
- Git

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/Lucasaa1/EcoPulseTech---ET-Fullstack-2.git
cd EcoPulseTech---ET-Fullstack-2
```

### 2. Ejecutar el backend

Desde la raíz del proyecto:

```bash
cd backend
mvn spring-boot:run
```

El backend estará disponible en:

http://127.0.0.1:8080

La base de datos SQLite se genera automáticamente durante la inicialización del sistema.

### 3. Ejecutar el frontend

Abrir una segunda terminal desde la raíz del proyecto:

```bash
cd frontend
npm ci
npm start
```

La aplicación estará disponible en:

http://localhost:3000

En Windows PowerShell se puede utilizar `npm.cmd` si la ejecución de scripts está restringida.

## Cuentas de demostración

| Usuario | Contraseña | Rol |
|---------|------------|-----|
| admin | admin | ADMIN |
| cliente | cliente | CLIENTE |

Estas cuentas corresponden exclusivamente al perfil de demostración local.

El administrador tiene acceso a la gestión de productos, mientras que el cliente dispone de las funcionalidades públicas de la tienda.

## API REST

| Método | Endpoint | Funcionalidad |
|--------|----------|---------------|
| GET | /api/productos | Listar productos |
| GET | /api/productos/{id} | Consultar producto |
| POST | /api/productos | Crear producto |
| PUT | /api/productos/{id} | Actualizar producto |
| DELETE | /api/productos/{id} | Eliminar producto |
| POST | /api/contacto | Registrar mensaje |
| GET | /api/auth/csrf | Obtener token CSRF |
| POST | /api/auth/login | Iniciar sesión |
| GET | /api/auth/me | Consultar sesión |
| POST | /api/auth/logout | Cerrar sesión |

Las operaciones de escritura sobre productos requieren el rol ADMIN.

## Seguridad

El sistema implementa:

- Autenticación mediante Spring Security.
- Almacenamiento de contraseñas mediante BCrypt.
- Control de acceso por roles.
- Protección de rutas administrativas.
- Protección CSRF.
- Cookies de sesión HttpOnly.
- Validaciones de datos en frontend y backend.

El perfil de demostración está destinado exclusivamente a la ejecución local.

## Pruebas unitarias

El frontend cuenta con 41 pruebas unitarias implementadas mediante Jest y React Testing Library, distribuidas en siete suites:

- Administración.
- API.
- Carrito.
- Catálogo.
- Contacto.
- Sesión.
- Validaciones.

Para ejecutar las pruebas:

```bash
cd frontend
npm test
```

## Compilación

### Frontend

```bash
cd frontend
npm run build
```

### Backend

```bash
cd backend
mvn clean verify
```

## Versiones del proyecto

| Versión | Descripción |
|---------|-------------|
| v1.0.0 | Implementación inicial del backend, SQLite y CRUD. |
| v2.0.0 | Integración de seguridad y React-Bootstrap. |
| v3.0.0 | Integración Fullstack y administración. |
| v4.0.0 | Pruebas unitarias y actualización de dependencias. |
| v5.0.0 | Validaciones finales y ampliación a 41 pruebas Jest. |

## Información académica

- Institución: Duoc UC
- Asignatura: Desarrollo Fullstack II
- Evaluación: Examen Final Transversal
- Año: 2026
- Versión final: 5.0.0
