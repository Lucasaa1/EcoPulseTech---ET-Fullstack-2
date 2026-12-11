# EcoPulse Tech · Backend V4

## Ejecución local

Instala JDK 17 y Maven. Desde la raíz del proyecto, ejecuta:

```powershell
cd backend
mvn spring-boot:run
```

El perfil `demo` está activo por defecto y Spring Boot escucha en `127.0.0.1:8080` y crea `ecopulsetech.sqlite` en el directorio de ejecución. Al primer arranque carga los seis productos originales. Los reinicios conservan productos, usuarios y mensajes de contacto. La base local está excluida de Git.

## Cuentas de demostración

Al primer arranque, el backend crea automáticamente las siguientes cuentas:

| Usuario | Contraseña | Rol |
| --- | --- | --- |
| admin | admin | ADMIN |
| cliente | cliente | CLIENTE |

El administrador puede crear, consultar, actualizar y eliminar productos desde el panel de administración. El cliente puede iniciar sesión y acceder a las funcionalidades públicas de la tienda, sin permisos administrativos.

Estas credenciales solo se inicializan en el perfil `demo`, limitado por defecto a la interfaz local. No expongas este entorno mediante túneles, proxies públicos ni cambios de dirección de escucha.

Para desactivar la inicialización de demostración, inicia con `mvn spring-boot:run -Dspring-boot.run.profiles=nodemo` (en PowerShell, entre comillas el argumento `-Dspring-boot.run.profiles=nodemo`). Este perfil utiliza una base separada, `ecopulsetech-no-demo.sqlite`, y no crea usuarios automáticamente. No reutilices la base de demostración en otros entornos. El perfil sin demostración no constituye por sí solo una configuración lista para producción.

Las contraseñas iniciales pueden personalizarse mediante las variables de entorno `ECOPULSE_DEMO_ADMIN_PASSWORD` y `ECOPULSE_DEMO_CLIENTE_PASSWORD`.

El backend almacena las contraseñas mediante hashes BCrypt y conserva los usuarios existentes al reiniciar. El catálogo y el formulario de contacto están disponibles sin iniciar sesión.

## Compilación y empaquetado

```powershell
mvn clean package
java -jar target/ecopulsetech-backend-4.0.0.jar
```

## API

| Solicitud | Resultado |
| --- | --- |
| `GET /api/auth/csrf` | Obtiene `headerName` y `token` para la sesión actual. |
| `POST /api/auth/login` | Recibe `username` y `password` como `application/x-www-form-urlencoded`. Devuelve 204 o 401. |
| `GET /api/auth/me` | Devuelve `username` y `roles` o responde 401. |
| `POST /api/auth/logout` | Invalida la sesión y responde 204. |
| `GET /api/productos` o `GET /api/productos/{id}` | Lectura pública. |
| `POST /api/productos`, `PUT /api/productos/{id}` y `DELETE /api/productos/{id}` | Escritura para `ADMIN`. |
| `POST /api/contacto` | Recibe `nombre`, `email`, `motivo` y `mensaje` en JSON. Guarda el mensaje en SQLite y devuelve 201 o 400. |

Conserva la cookie de sesión y envía el token CSRF en la cabecera indicada por `headerName` para las solicitudes de escritura. Solicita un token nuevo después de iniciar o cerrar sesión. Un token ausente o inválido devuelve 403.

Si accedes a la API desde el navegador en un origen distinto durante el desarrollo, incluye las credenciales y usa el mismo nombre de host para ambos proyectos, ya sea `localhost` o `127.0.0.1` con el frontend en el puerto 3000.

En un entorno HTTPS que no use el perfil de demostración, configura `ECOPULSE_COOKIE_SECURE=true`.

Las solicitudes de creación y actualización de productos validan el formato de la imagen: ruta local bajo `/images/` con extensión de imagen admitida o URL absoluta HTTP/HTTPS sin credenciales.
