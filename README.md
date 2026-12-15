# Mohammed Abu-Shqear, Portfolio

Personal portfolio for Mohammed Abu-Shqear: full-stack engineer and co-founder of BURAQ Games Studio.

## Stack

- [Astro](https://astro.build/) (static output, no client framework, one small script)
- Hand-written CSS with design tokens, light and dark themes
- Geist and Geist Mono (self-hosted via Fontsource)
- Phosphor icons, inlined as SVG
- Images optimized at build time with `astro:assets`

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check + static build into dist/
npm run preview
```

## Edit the content

All copy lives in one file: [`src/data/site.ts`](src/data/site.ts) (bio, projects, experience, skills, links).
Screenshots live in `src/assets/screenshots/`. The CV is `public/resume.pdf`.

## Structure

```
src/
  data/site.ts        content, single source of truth
  layouts/Base.astro  head, SEO, theme bootstrap
  components/         Nav, Hero, About, Work, Experience, Skills, Contact
  styles/global.css   tokens, components, motion
  scripts/main.ts     theme toggle, reveals, dialogs
```

## Deploy

Pushing to `main` builds and publishes to GitHub Pages through `.github/workflows/deploy.yml`.

## Contact

- LinkedIn: [Mohammed Abu-Shqear](https://www.linkedin.com/in/abushqear-dev/)
- GitHub: [@abushqear-dev](https://github.com/abushqear-dev)
- Email: m.abushqear.dev@gmail.com
