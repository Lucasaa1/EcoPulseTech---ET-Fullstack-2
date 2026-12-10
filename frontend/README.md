# EcoPulse Tech — Evaluación Sumativa N.º 2

Aplicación con React 18, React Router, React-Bootstrap y Axios. Conserva las vistas originales y el carrito local. La API de EcoPulse Tech V3 proporciona el catálogo, el envío de contacto y la administración de productos.

## Requisitos

- Node.js y npm.
- Backend V3 iniciado según `backend/README.md`.
- Google Chrome para las pruebas de Karma/Jasmine.

## Ejecutar

Abre la carpeta donde está `package.json` y ejecuta:

```cmd
npm ci
npm start
```

Abre http://localhost:3000/. Webpack redirige `/api` al backend local en el puerto 8080. Puedes indicar otro destino con la variable `ECOPULSE_API_TARGET`.

Para generar la compilación de producción:

```cmd
npm run build
```

Sirve los archivos de `dist/` con redirección de las rutas de la aplicación a `index.html` y dirige `/api/*` a Spring Boot en el mismo origen.

## Pruebas

```cmd
npm test
```

**Karma + Jasmine**: 10 pruebas que cubren los cinco tipos propuestos por el docente: renderizado (normal y condicional), props, estado, eventos; además, lógica del carrito, validación y un mock de `localStorage`. Las pruebas están en `tests/tienda.spec.js` (01–04) y `tests/componentes.spec.jsx` (05–10).

El reporte de cobertura de esta suite se genera en `coverage/html/index.html`, con resumen en terminal. Los porcentajes pueden cambiar respecto a las versiones anteriores al reducir el conjunto de pruebas.

```cmd
npm run test:jest
```

**Jest + React Testing Library**: 3 pruebas adicionales, en `jest-tests/ecopulse.test.jsx`, inspiradas en las actividades del profesor: props/renderizado, clic/cambio de estado con `jest.fn()` y errores de validación del formulario. Se ejecutan por separado, no se mezclan con las diez de Jasmine. Los clics que actualizan el estado están sincronizados mediante `act()`. Karma sirve las imágenes durante las pruebas de componentes mediante una ruta proxy.

## Estructura

- `src/main.jsx`: arranque de React, Router y CSS/Bootstrap.
- `src/App.jsx`: rutas, estado compartido del carrito y persistencia con `useEffect`.
- `src/components/`: componentes reutilizables de interfaz.
- `src/pages/`: Inicio, Productos, Contacto y Carrito.
- `src/api/`: cliente Axios, sesión, productos y contacto.
- `src/data/productos.js`: catálogo original utilizado por las pruebas.
- `src/utils/carrito.js`: cálculos y almacenamiento del carrito.
- `src/utils/tienda.js`: formato de precios y validación del formulario.
- `src/style.css`: estilos originales y ajustes responsivos.
- `webpack.config.cjs`: servidor de desarrollo y compilación.
- `karma.conf.cjs`: Karma, Jasmine, navegador Chrome y cobertura.
- `jest.config.cjs` y `jest.setup.cjs`: configuración de Jest.

## Demostración para la EV2

1. Mostrar la estructura en VS Code y explicar la división entre datos, vistas y lógica.
2. Mostrar productos, carrito, componentes, props, `useState` y `useEffect`.
3. Usar las herramientas de desarrollo del navegador para simular celular, tablet y escritorio. Explicar `col-12`, `col-md-6` y `col-lg-4`.
4. Ejecutar `npm test` y explicar las 10 pruebas de Jasmine, incluidos los mocks.
5. Abrir el reporte de cobertura y explicar sentencias, ramas, funciones y líneas.
6. Si lo solicita el docente, ejecutar `npm run test:jest` y explicar las 3 pruebas complementarias.

## Límites de la aplicación

El carrito guarda las cantidades en `localStorage` y toma los precios del catálogo actualizado. El formulario de contacto guarda los mensajes en SQLite. Para el panel de productos, inicia sesión con una cuenta que tenga el rol `ADMIN`.

## Entrega

Comprimir el proyecto sin las carpetas `node_modules`, `dist` ni `coverage`. No incluir el contenido generado al ejecutar las pruebas.
