# auishikpyne.github.io

Personal portfolio of Auishik Pyne, built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check + production build into dist/
```

## Updating content (no HTML needed)

| What | Where |
|---|---|
| Name, bio, stats, "Now", experience, skills, education, publications, hobbies | `src/data/profile.ts` |
| Project case studies (one Markdown file each) | `src/content/projects/*.md` |
| Résumé PDF | `public/assets/doc/Auishik_Pyne_resume.pdf` |
| Portrait photo | `src/assets/portrait.jpg` (then run `npm run og` to refresh the social preview) |

### Adding a project
Copy any file in `src/content/projects/`, rename it (the file name becomes the URL), and edit the frontmatter.
Optional fields for richer case studies:

- `heroImage`: a screenshot in `src/assets/projects/` (it's optimized automatically)
- `video`: a YouTube/Loom/Vimeo **embed** URL, or a file in `public/videos/`
- `workflow`: steps rendered as a pipeline (`actor`: Client, AI, Human or System)
- `gallery`: a list of `{ src, alt, caption }` screenshots
- `links.repo` / `links.demo`
- `featured: true`: shows the project as a large card at the top

## Deploying
Pushing to `master` builds and deploys automatically (`.github/workflows/deploy.yml`).
One-time setup: **GitHub repo → Settings → Pages → Source: GitHub Actions**.

## Résumé
The one-page résumé is written in `resume/resume.html`. Edit it, then run `npm run resume` (needs Google Chrome)
to regenerate `public/assets/doc/Auishik_Pyne_resume.pdf`, which the site links to.
