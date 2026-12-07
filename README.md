# Faseeh Ahmad · Portfolio

Personal portfolio built with Next.js 16 (App Router, Cache Components), Tailwind CSS v4 and Motion. The visual system follows `DESIGN.md`.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (the page prerenders as static HTML)
npm run start
npm run lint
```

## Edit content

Copy and links live in `data/`. Components only render that data.

| File | Controls |
| --- | --- |
| `data/site.ts` | Name, bio, typewriter roles, location, facts, social and contact links, contact form topics |
| `data/projects.ts` | Project cards, the Classroom AI flagship showcase, filter categories |
| `data/skills.ts` | Skill tiles. "Also shipped with" is derived from the project stacks |

Dummy copy and placeholder links are marked in comments. Placeholder URLs use `https://example.com/...`.

## Add images

Every image shows a labeled placeholder with its target path and recommended size until you add the file:

1. Export the image at the listed size and save it at the listed path, for example `public/images/projects/classroom-ai-web.png`.
2. Set `ready: true` on that image in `data/site.ts` or `data/projects.ts`.

| Image | Path | Size |
| --- | --- | --- |
| Profile photo (cropped to a circle) | `public/profile-image.jpg` (already added, 400 × 400) | 800 × 800 (1:1) recommended |
| Project covers (one per project) | `public/images/projects/<project-id>.png` | 1600 × 1000 (16:10) |

For the mobile apps, place phone screenshots on a 16:10 canvas so all cards crop the same way.

## Contact form

The form needs no backend: it validates the fields, then opens the visitor's email app with the message filled in. To store messages on a server instead, replace `openMailDraft` in `components/contact/contact-form.tsx` with a Server Action or a form service.

## Deploy

Set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) so canonical URLs, the generated Open Graph image and structured data use your domain. On Vercel the production domain is used when it is not set.
