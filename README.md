# Portfolio — Jaime Neira Azor

Portfolio profesional (**Klein Cobalt Architectural Edition**) migrado a **Astro + TypeScript** con salida estática lista para Vercel, coreografía **GSAP** (`ScrollTrigger` + `Flip`) y emblema isométrico **3D JN** en **Three.js** cargado de forma diferida.

## Arquitectura del proyecto

```text
public/
  favicon.svg                 # Emblema Klein Cobalt JN
  CV_Jaime_Neira_Azor.pdf     # Currículum descargable (/CV_Jaime_Neira_Azor.pdf)
  legendarium/                # Capturas de Legendarium
  wodlog/                     # Capturas de WOD Log
src/
  data/                       # Módulos tipados (jnLogo, navigation, agentic, projects, trajectory, stack, credentials, contact)
  styles/                     # tokens.css y global.css (paleta Klein Cobalt)
  layouts/                    # BaseLayout.astro (head, vernier, navbar adaptativa, drawer móvil)
  components/                 # JnLogoSvg + 7 capítulos editoriales y modales accesibles
  scripts/                    # app.ts (GSAP/Flip/ScrollTrigger + interacciones) y heroLogo3d.ts (Three.js diferido)
  pages/                      # index.astro
```

## Comandos

```bash
npm install
npm run dev      # Servidor de desarrollo local
npm run check    # Comprobación de tipos con astro check
npm run build    # Build estático en dist/
npm run preview  # Vista previa local del build estático
```

## Sistemas en producción

- **[Summoner's Fantasy](https://summoners-fantasy.com)** — Plataforma fullstack de fantasy esports para la LEC con ingesta horaria vía Cloudflare Browser Rendering API, FastAPI + APScheduler en Docker/VPS/Nginx, Supabase RLS, Next.js 14 y CI/CD en GitHub Actions.
- **[WOD Log](https://github.com/Jaimeneira9/wod-log)** — Seguimiento de fuerza y CrossFit en React 19 + TypeScript + Tailwind v4 + Supabase, calculadora 1RM con cargador cinético IWF, GSAP Flip y 97 tests en Vitest.
- **[Legendarium](https://github.com/Jaimeneira9/Legendarium)** — App móvil en React Native (Expo) + FastAPI + Supabase PKCE unificando hábitos, biblioteca (Google Books API), cartelera (TMDB API) y finanzas automáticas por webhooks de Gmail API.

## Contacto

- **Portfolio:** https://portfolio-six-sand-94.vercel.app/
- **Email:** jaimeneiraazor@gmail.com
- **LinkedIn:** [jaime-neira-azor](https://linkedin.com/in/jaime-neira-azor-62b31b30a)
- **GitHub:** [Jaimeneira9](https://github.com/Jaimeneira9)
