# Orange Chat 🍊
*Your world, your style.*

Prototipo funcional (HTML + CSS + JS, sin dependencias) de Orange Chat.

## Estructura
- `index.html`: toda la app
- `app-icon.png` / `ai-icon.png`: icono de la app y de Orange AI
- `stickers/orange-bot/` y `stickers/mewrange/`: paquetes de stickers (16 PNG cada uno)

## Probar
Abre `index.html` en el navegador, o activa GitHub Pages (Settings → Pages → rama `main`, carpeta `/root`).

## Conectar Supabase (inicio de sesión con Google)
En `index.html` busca `SUPABASE_URL` y `SUPABASE_ANON_KEY` y pega tus claves.
Añade antes del script principal:
`<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>`
Luego activa Google en Supabase: Authentication → Sign In / Providers → Google.

## Pendiente (etapas)
2. Cuentas, chats en tiempo real, amigos, grupos e invitaciones (Supabase)
3. Sistema social · 4. Personalización avanzada · 5. Llamadas, Orange AI real, APK (Capacitor)
