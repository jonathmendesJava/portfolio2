# Portfolio

Site pessoal em React + Vite + TypeScript, com **Chakra UI** para componentes e **anime.js** para animações. Pronto para deploy na [Vercel](https://vercel.com).

## Stack

- React 19 + Vite 8 + TypeScript
- Chakra UI v3
- anime.js v4
- [react-doctor](https://github.com/millionco/react-doctor) — diagnóstico de qualidade React

## Estrutura

```
src/
  app/              # App root e providers
  components/
    layout/         # Header, footer, sections wrapper
    ui/             # Cards, headings, orbs reutilizáveis
  sections/         # Hero, Sobre, Experiência, Projetos, Skills, Contato
  data/             # Conteúdo editável (portfolio.content.ts)
  hooks/            # Scroll spy, in-view animations, reduced motion
  lib/anime/        # Presets e runners anime.js
  theme/            # Sistema de design Chakra
  types/            # Tipos do domínio
  utils/            # Helpers (scroll)
  styles/           # CSS global (grain, motion)
```

## Começar

```bash
npm install
npm run dev
```

## Personalizar

Edite `src/data/portfolio.content.ts` com seu nome, experiências, projetos, links e e-mail.

## Qualidade (react-doctor)

```bash
npm run doctor      # analisa o projeto
npm run doctor:fix  # corrige o que for automático
```

## Deploy na Vercel

1. Conecte o repositório em [vercel.com/new](https://vercel.com/new)
2. Framework: **Vite**
3. Build: `npm run build` · Output: `dist`

O `vercel.json` já inclui rewrite SPA.

## Design

Inspirado em tendências 2025–2026: dark mode, tipografia bold, acentos “dopamine” (ciano/violeta), motion com respeito a `prefers-reduced-motion`, seções objetivas para recrutadores.
