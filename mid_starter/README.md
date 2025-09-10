# Musical Identity Dashboard — Starter

Stack: **Next.js 14 + React 18 + Tailwind**. Incluye rutas API para **Spotify Client Credentials**.

## Arranque rápido
```bash
npm install
cp .env.local.example .env.local   # completa tus credenciales
npm run dev
```

## Variables de entorno
Crea `.env.local` en la raíz:
```
SPOTIFY_CLIENT_ID=tu_id
SPOTIFY_CLIENT_SECRET=tu_secret
```

## Endpoints útiles
- `GET /api/spotify/ping` → sanity check.
- `GET /api/spotify/artists?ids=id1,id2,...` → nombre, imagen, géneros, followers, popularidad.

## Próximos pasos
- Agregar módulos en `/lib` para:
  - parsear JSON de Spotify y **agrupar por mes**,
  - construir **vectores por artista** (minutos) y participación,
  - detectar **descubrimientos** y **obsesiones**,
  - `rollup` de **géneros**.
- Crear vistas `/top`, `/timeline`, `/insights`.
- Ajustar `next.config.js` para hosts de imágenes adicionales si los necesitás.
