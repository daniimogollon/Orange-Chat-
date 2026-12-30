# Orange Chat 🍊
*Your world, your style.*

Prototipo de aplicación de mensajería social (HTML, CSS y JavaScript, sin compilador).
La interfaz es adaptable a pantallas pequeñas y escritorio; conserva los perfiles
personalizables y los paquetes de stickers de Orange Bot y Mewrange.

## Probar
Abre `index.html` en el navegador, o ejecuta `python -m http.server 8000` y visita
`http://localhost:8000`. También puedes usar GitHub Pages (rama `main`, carpeta `/root`).

## Estructura
- `index.html`: estructura de pantallas y formularios.
- `css/base.css`: componentes y estilos originales.
- `css/interface.css`: nuevo diseño responsive, login, navegación, chats y modo oscuro.
- `js/app.js`: flujo de la app, chats de demo, perfiles, grupos, momentos, rachas e IA de demo.
- `js/config.js`: configuración pública de Supabase (vacía por defecto).
- `js/catalog.js`: catálogo de temas, banners, marcos y estilos.
- `js/components/visuals.js`: iconos, ilustraciones y catálogo de stickers.
- `js/services/storage.js`: preferencias locales; conserva las claves de almacenamiento originales.
- `app-icon.png`, `ai-icon.png` y `stickers/`: recursos gráficos originales.

## Estado de la demo
No hay servidor de mensajería conectado. La entrada con Google o correo sin
configurar es de prueba; tampoco se envían reportes ni se establecen llamadas reales.
Las preferencias se guardan localmente. Orange AI usa respuestas de demostración.
El perfil y los cambios locales todavía no se sincronizan entre dispositivos.

## Siguiente etapa: Supabase e IA
La configuración pública se encuentra en `js/config.js`. Antes de habilitar
Google, añade el SDK de Supabase (v2), registra el dominio y redirección en
Authentication, y completa la gestión de sesiones y el cierre de sesión real.
No incluyas secretos de IA ni claves privadas/service_role en el frontend.

Para la versión en línea falta implementar la base de datos y políticas de acceso
por usuario, la sincronización de mensajes y grupos, el envío real de reportes,
el bloqueo en servidor y la conexión de Orange AI mediante un backend autorizado.
También queda pendiente la integración de llamadas reales y el empaquetado Android.
