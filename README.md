# Tejas Vilas Kondhalkar — Hardware Meets AI Portfolio & Lab

Interactive 3D personal portfolio and browser-based ECE + AI/ML engineering laboratory for **Tejas Vilas Kondhalkar** (B.Tech ECE with AI/ML Minor, Faculty of Technology, University of Delhi — Class of 2027).

## Tech Stack
- **Frontend**: React 18, Vite 5, Tailwind CSS
- **3D & Shaders**: Three.js, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, custom GLSL background shader
- **Motion & UX**: GSAP + ScrollTrigger, Lenis smooth scroll, Framer Motion, View Transitions API
- **Typography**: `@fontsource/space-grotesk`, `@fontsource/sora`, `@fontsource/inter`, `@fontsource/jetbrains-mono`

## Editable Content
All copy, links, resume metrics, skills, projects, internships, publications, certifications, and placeholder slots live in [`src/data/content.js`](./src/data/content.js).

## Local Development
```bash
npm install
npm run dev
npm run build
npm run preview
```

## GitHub Pages Deployment
- Repository: `https://github.com/TejasTechluxverse7/My_Portfolio`
- Live URL (GitHub Pages): `https://tejastechluxverse7.github.io/My_Portfolio/`
- Automated deployment is configured via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) and `gh-pages` branch artifacts.
