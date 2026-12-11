# EcoPulse Tech · Frontend V4

Aplicación de tienda con React, React Router, React-Bootstrap, Webpack y Axios. El backend proporciona el catálogo, recibe los mensajes de contacto y autoriza la administración. El carrito guarda sus cantidades en `localStorage` y calcula los totales con el catálogo vigente.

## Desarrollo local

Instala Node.js y npm. La V4 se verificó con Node.js 24. Desde la raíz del proyecto, inicia primero Spring Boot según [el README del backend](../backend/README.md). En otra terminal, ejecuta:

```powershell
cd frontend
npm ci
npm start
```

Abre [la aplicación](http://localhost:3000/). Webpack reenvía `/api` a `http://127.0.0.1:8080`. Si el backend usa otro puerto, define `ECOPULSE_API_TARGET` con su URL antes de ejecutar `npm start`.

Usa `/login` para acceder con una cuenta configurada en el backend. La cuenta con rol `ADMIN` puede abrir `/admin`. La sesión usa una cookie HttpOnly y el cliente renueva el token CSRF al iniciar o cerrar la sesión.

## Pruebas y compilación

```powershell
npm test
npm run test:karma
npm run build
```

Jest ejecuta 30 pruebas de comportamiento organizadas por funcionalidad en `jest-tests/`. Las pruebas usan React Testing Library y simulan el servicio API o el transporte de Axios. Karma ejecuta sus 10 pruebas de Jasmine con Chrome headless y escribe el reporte en `coverage/html/index.html`. Si Karma no encuentra Chrome, define `CHROME_BIN` con la ruta de su ejecutable.

La compilación genera `dist/`. Para desplegarla, sirve sus archivos y utiliza `index.html` como fallback para las rutas de React Router. Reenvía `/api/*` a Spring Boot desde el mismo origen.
