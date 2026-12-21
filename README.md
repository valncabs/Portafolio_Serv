# Tecni Jiménez — Portafolio de servicios de autoclaves

Sitio web de **Juan Bautista Jiménez Jiménez** (Tecni Jiménez · Centro de Equipos Médicos).
Hecho con **React 19 + Vite + Tailwind CSS v4 + Motion** (animaciones).

## Cómo verlo

```bash
npm install      # solo la primera vez
npm run dev      # abre http://localhost:5173
```

## Cómo publicarlo

```bash
npm run build    # genera la carpeta dist/
```
Sube el contenido de `dist/` a cualquier hosting estático (Netlify, Vercel, GitHub Pages, cPanel…).

## Qué editar

Todo el contenido está en **`src/data/site.js`**:

| Qué | Dónde |
|---|---|
| WhatsApp, teléfono, correo, ciudad, horario | `CONTACT` |
| Nombre, cargo y foto de Juan Bautista | `OWNER` |
| Habilidades del perfil "Quién soy" | `SKILLS` |
| Servicios, pasos de restauración, proceso | `SERVICES`, `BUILD_STEPS`, `PROCESS` |
| Trabajos del portafolio | `WORKS` |
| Preguntas frecuentes | `FAQ` |

### Fotos
- **Foto de Juan Bautista:** `public/images/juan-bautista.jpg` (vertical, 4:5)
- **Foto del inicio:** `public/images/inicio.jpeg` (vertical, 4:5).
- **Fotos de trabajos:** `public/images/trabajos/trabajo-2.jpeg` … `trabajo-6.jpeg` (vertical, 4:5).
  Para agregar más, súmalas a `WORKS` en `site.js`.
- Si una foto no existe, el sitio muestra un marcador neutro (o el emblema, en el caso de la foto de Juan Bautista).

### Logo
`public/images/` contiene el logo original (`logo.jpeg`) y versiones con fondo transparente
(`logo.png`, `logo-blanco.png`, `emblema.png`, `emblema-blanco.png`).
