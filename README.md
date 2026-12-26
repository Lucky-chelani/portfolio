# luckychelani.tech

Personal portfolio of **Lucky Chelani** — Flutter Developer & Mobile Engineering Lead.

## Stack

- **Next.js 16** (App Router, Static Export for GitHub Pages)
- **TypeScript** & **Tailwind CSS v4**
- **Framer Motion** — damped spring physics, scroll-velocity marquee, vernier scroll ruler, 3D specular tilt cards, and masked editorial reveals
- **MDX** (`next-mdx-remote`) — architecture case studies in `src/content/projects/`
- **Interactive Lab** — TypeScript mirror of [`indian_input_formatter`](https://pub.dev/packages/indian_input_formatter) with real Verhoeff (Aadhaar) and Luhn Mod-36 (GSTIN) checksums

## Local Development

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build
```

Pushing to `main` triggers `.github/workflows/static.yml`, which builds the static export into `./out` and deploys directly to GitHub Pages for `luckychelani.tech`.
