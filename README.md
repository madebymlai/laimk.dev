<!-- markdownlint-disable-next-line MD041 -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/banner-light.svg">
    <img src="docs/assets/banner-dark.svg" alt="laimk.dev" width="520">
  </picture>
</p>

## Introduction

Source repository for [laimk.dev](https://laimk.dev), a static personal site and portfolio built with [Astro](https://astro.build) and Tailwind CSS and deployed to GitHub Pages.

## Editing content

All site copy and structured data live in [`src/config.ts`](src/config.ts):

| Field | What it controls |
| :--- | :--- |
| `name`, `title` | Hero heading and browser tab title |
| `description` | `<meta name="description">` |
| `accentColor` | Primary link and highlight color across the site |
| `social` | Header and footer links (email, GitHub, LinkedIn, X) |
| `aboutMe` | About section prose |
| `skills` | Skill pills |
| `projects[]` | Project cards (`name`, `description`, `link`, `skills[]`) |
| `experience[]` | Work history (`company`, `title`, `dateRange`, `bullets[]`) |
| `education[]` | Schooling (`school`, `degree`, `dateRange`, `achievements[]`) |

Any list field left empty (`[]`) hides its section automatically.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the built output locally
```

## Deployment

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the static site with Astro and publishes it to GitHub Pages. The custom domain is configured in [`public/CNAME`](public/CNAME).

## License

Based on [RyanFitzgerald/devportfolio](https://github.com/RyanFitzgerald/devportfolio) and released under the [MIT License](LICENSE.md).
