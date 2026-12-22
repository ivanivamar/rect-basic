# Universo héroe

Aplicación React con una lista de héroes. `App` carga la colección desde `HeroService` y proporciona los datos a `HeroList`, que pasa cada héroe a `HeroCard`. En `/heroes` se pueden crear héroes mediante un diálogo y en sus tarjetas se pueden eliminar. Cada tarjeta enlaza a su vista de detalle; si la lista está vacía, se muestra un mensaje alternativo. La colección se guarda en memoria y vuelve a sus valores iniciales al recargar la página.

Las rutas públicas son `/`, `/heroes`, `/detalle/:id`, `/tareas`, `/hooks` y `/login`. En `/tareas` se pueden añadir, completar y eliminar tareas; la lista se mantiene en memoria mientras se visita la vista. La ruta `/admin` redirige al inicio si no hay sesión. El formulario de `/login` inicia una sesión simulada al recibir un correo válido y un mensaje de al menos 10 caracteres y redirige a `/admin`; el nombre es opcional y no se envían datos a ningún servidor. La sesión se pierde al recargar la página. Esta protección es solo una demostración en el cliente, no una autenticación segura.

En `/hooks`, `useState` mantiene el contador y el texto del campo controlado, `useEffect` actualiza el título de la pestaña con el contador y restaura el título anterior al salir, y `useRef` permite enfocar el campo.

La aplicación se organiza por dominio: `src/heroes/components` contiene la interfaz de héroes, `src/heroes/data` sus datos de ejemplo y `src/heroes/services` el servicio en memoria; `src/todos/components` contiene la interfaz de tareas y `src/auth/components` el formulario de acceso. `src/components` contiene el componente raíz y la cabecera de la aplicación.

Los estilos compartidos y de estructura están en `src/components/App.css`; los estilos específicos se importan desde sus respectivos componentes.

## Variables de entorno

Vite lee `.env` al arrancar. Puedes copiar `.env.example` como `.env` y configurar `VITE_API_URL` y `VITE_APP_NAME`; sus valores se muestran en `/hooks`. Si faltan o están vacíos, se usan `http://localhost:3000/api` y `Universo héroe`. La URL es ilustrativa: la aplicación no realiza peticiones a ella. Reinicia el servidor después de cambiar estas variables.

No incluyas archivos `.env` locales ni credenciales, claves privadas o tokens en el repositorio. `.env.example` solo debe contener valores públicos de ejemplo. **Las variables `VITE_` se incorporan al código enviado al navegador y son públicas**, por lo que nunca deben contener secretos, aunque el archivo esté ignorado por Git.

```bash
npm install
npm run dev
```

Ejecuta las pruebas con `npx vitest run`.
