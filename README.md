# Harshit Pandey — Portfolio

Next.js 16 · React 19 · Tailwind CSS 4 · Framer Motion · Lenis.

```bash
npm install
npm run dev
```

## Editing content

| What | Where |
| --- | --- |
| Name, email, links, WhatsApp number | `src/data/site.ts` |
| About, experience, skills, education copy | `src/data/content.ts` |
| Client projects and case studies | `src/data/projects.ts` |
| Hero portrait | `public/images/harshit.jpg` |
| Résumé download | `public/Harshit-Pandey-Resume.pdf` |
| Project screenshots | `public/projects/<slug>/` — refresh with `node scripts/capture.mjs [--force] [slug]` |
| CRM screenshots | add images to `public/crm/`, then set `src` in `experience.crmShots` (`src/data/content.ts`) |

## Contact form

The form posts to `src/app/api/contact/route.ts`, which sends email through [Resend](https://resend.com).
Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` (set the same variable in your host's
environment settings when deploying). Without a key the form reports that it could not send and
offers an email link instead — it never shows a false success.

Set `NEXT_PUBLIC_SITE_URL` to the live URL so social-share previews resolve correctly.
