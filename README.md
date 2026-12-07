# ShockTalk Marketing Website

Next.js + Tailwind + React recreation of [shocktalk.io](https://www.shocktalk.io), migrated off Squarespace so the site can be edited in-repo with an agent.

## Stack

- **Next.js** (App Router)
- **React**
- **Tailwind CSS**
- Static content in `content/` for long-form legal pages

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Previews and deploys

- **Every pull request gets a preview** anyone can open: `https://pr-<number>-shocktalk-marketing-website.austin-504.workers.dev`. The Preview workflow (`.github/workflows/preview.yml`) builds it a few minutes after each push and comments the link on the PR. It uploads a Worker *version* with a preview alias and deploys nothing, so shocktalk.io is unaffected. Previews send `X-Robots-Tag: noindex`, and the contact form on a preview sends real email. To rebuild one by hand, run the Preview workflow with the PR number.
- **Merging to `main` deploys shocktalk.io** (Deploy workflow).

## Pages

| Route | Source |
| --- | --- |
| `/` | Welcome |
| `/team` | Team |
| `/product-vision` | Product vision |
| `/group-events` | How it works |
| `/pricing` | Pricing + FAQ |
| `/support` | Support |
| `/informed-consent` | Privacy / informed consent |
| `/terms-of-service` | Terms of service |
| `/account-deletion` | Account deletion |

## Assets

Images and the hero background video live in `public/images` and `public/video`.
