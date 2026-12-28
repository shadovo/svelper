<img height="150" alt="Svelper" src="/static/svelper-logo.svg" />

[![Check & Lint](https://github.com/shadovo/svelper/actions/workflows/main.yml/badge.svg?branch=main)](https://github.com/shadovo/svelper/actions/workflows/main.yml)
[![CodeQL](https://github.com/shadovo/svelper/actions/workflows/codeql-analysis.yml/badge.svg)](https://github.com/shadovo/svelper/actions/workflows/codeql-analysis.yml)
[![Lighthouse](https://github.com/shadovo/svelper/actions/workflows/lighthouse.yml/badge.svg?branch=main)](https://github.com/shadovo/svelper/actions/workflows/lighthouse.yml)

This is the source for [www.svelper.com](http://www.svelper.com) which is a for free, for fun project. I build this to learn more about Svelte and SvelteKit as well as have a collection of things I find useful when developing but always have to look up everytime I create a new project 😅.

## Developing

Use the Node.js version in `.nvmrc`. After installing dependencies with `npm install`, start a development server:

```bash
npm run dev
```

## Testing

Run the smoke tests (they build and preview the site first):

```bash
npx playwright install chromium
npm test
```

## Building

To create a production version of your app:

```bash
npm run build
```

You can preview the production build with `npm run preview`.

## Great libraries that you should check out

[ress.css](https://github.com/filipelinhares/ress) - A modern css reset  
[Prism](https://prismjs.com/) - Online syntax highlighting  
[SvelteKit](https://kit.svelte.dev/) - Easy way to create new projects
