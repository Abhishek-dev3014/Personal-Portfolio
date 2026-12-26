# Abhishek Singh’s portfolio

A Next.js and TypeScript site for mobile, web, and machine learning projects. See the [ten design references and visual sources](docs/design-research.md) for the redesign.

## Local development

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Production checks

```sh
npm run typecheck
npm run build
npm start
```

## Updating the portfolio

- Edit [data/site.ts](data/site.ts) for contact details, skills, work history, and projects. Set `featured: true` to include a project on the homepage. The list order determines display order.
- Choose a preview in [ProjectVisual](components/project-visual.tsx) and place new product artwork in [public/projects](public/projects).
- Keep [the résumé](public/resume.pdf), [social preview](public/og-image.png), and `siteConfig.domain` in sync with the public deployment.
