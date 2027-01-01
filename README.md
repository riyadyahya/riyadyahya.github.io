# riyadyahya.github.io

My portfolio and résumé site: [riyadyahya.github.io](https://riyadyahya.github.io). It's a static Next.js site, hosted on GitHub Pages.

## Stack

- Next.js 16 (App Router, static export) and React 19
- TypeScript
- Tailwind CSS 4
- GitHub Actions and GitHub Pages

## Run it locally

You need Node.js 24, the version CI uses, and pnpm 10 (`corepack enable` picks up the version pinned in `package.json`).

```bash
git clone https://github.com/riyadyahya/riyadyahya.github.io.git
cd riyadyahya.github.io
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

- `pnpm lint` runs ESLint.
- `pnpm build` exports the static site to `out/`.

## Where things live

| Path | What it holds |
| - | - |
| `src/constants.ts` | Nearly all the content: intro, services, results, clients, work history, skills and FAQ |
| `src/app/` | Pages, including the résumé, the service pages, `llms.txt`, the sitemap and the social image |
| `src/components/` | The sections the pages are built from |
| `src/structuredData.ts` | Schema.org data for search engines |

## Deployment

Every push to `main` builds the site and publishes it with the [Deploy to GitHub Pages](.github/workflows/deploy.yml) workflow. You can also run that workflow by hand from the Actions tab.

## License

[MIT](LICENSE)

## Contact

- LinkedIn: [Riyad Yahya](https://www.linkedin.com/in/riyad-yahya/)
- GitHub: [@riyadyahya](https://github.com/riyadyahya)
