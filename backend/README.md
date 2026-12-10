# EcoPulse Tech · Backend V3

Ejecuta `mvn spring-boot:run` desde `backend/` con Java 17. Spring Boot abre el puerto 8080 y crea `ecopulsetech.sqlite` en el directorio de ejecución. Para crear las cuentas de demostración, define localmente `ECOPULSE_DEMO_ADMIN_PASSWORD` para `admin` y `ECOPULSE_DEMO_CLIENTE_PASSWORD` para `cliente` antes del arranque. Cada variable habilita su cuenta si todavía no existe. El backend guarda los hashes BCrypt y conserva las cuentas existentes.

| Solicitud | Resultado |
| --- | --- |
| `GET /api/auth/csrf` | Obtiene `headerName` y `token` para la sesión actual. |
| `POST /api/auth/login` | Recibe `username` y `password` como `application/x-www-form-urlencoded`. Devuelve 204 o 401. |
| `GET /api/auth/me` | Devuelve `username` y `roles` o responde 401. |
| `POST /api/auth/logout` | Invalida la sesión y responde 204. |
| `GET /api/productos` o `GET /api/productos/{id}` | Lectura pública. |
| `POST /api/productos`, `PUT /api/productos/{id}` y `DELETE /api/productos/{id}` | Escritura para `ADMIN`. |
| `POST /api/contacto` | Recibe `nombre`, `email`, `motivo` y `mensaje` en JSON. Guarda el mensaje en SQLite y devuelve 201 o 400. |

Conserva la cookie de sesión y envía el token en la cabecera indicada por `headerName` para las solicitudes de escritura. Solicita un token nuevo después de iniciar o cerrar sesión. Un token ausente o inválido devuelve 403. En el navegador, incluye las credenciales y usa el mismo nombre de host para ambos proyectos, ya sea `localhost` o `127.0.0.1`. Para servir el backend mediante HTTPS, configura `ECOPULSE_COOKIE_SECURE=true`.
