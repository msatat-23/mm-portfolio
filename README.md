# Muhammad Msatat | Portfolio

Personal portfolio of Muhammad Msatat, a Full Stack Engineer working with TypeScript, React, Next.js and NestJS.
Live site: https://muhammad-msatat.netlify.app

The site is bilingual (English and Arabic, with RTL support), supports light and dark themes, and has a working contact form.

## Tech stack

- Next.js (App Router), React and the React Compiler
- i18next / react-i18next for English and Arabic
- Motion (Framer Motion) for animations
- CSS Modules and Tailwind CSS
- Nodemailer for the contact form API route

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## Environment variables

The contact form (`app/api/contact/route.js`) needs these in `.env.local` (never commit this file):

```bash
GMAIL_USER=
GMAIL_APP_PASSWORD=
CONTACT_RECEIVER_EMAIL=
```

On Netlify, add the same variables in the site's environment settings.

## Project structure

```
app/            Routes: home, about, project details, contact API, sitemap, robots
components/     Page sections and UI (navbar, home header, tech stack, experience, projects, footer)
data/           Content: projects.json and experience.json (English and Arabic)
hooks/          Reveal-on-scroll and active-section observers
icons/          Tech stack icon components
utils/          i18n configuration and helpers
public/         Images and the downloadable CV
```

## Updating the content

- **Projects:** edit `data/projects.json`. Each project has `id`, `title`, `description`, `problem`, `features`, `challenges` (each with `en` and `ar`), plus `technologies`, `links` and `images`. Put images in `public/images/<id>/`. Empty links are hidden or shown as unavailable.
- **Experience:** edit `data/experience.json`.
- **Texts and labels:** edit `utils/i18n.js` (both language blocks).
- **CV:** replace `public/pdf/Muhammad_msatat_CV.pdf`.
- **Tech icons:** add a component in `icons/techStack.js`, then add it to `components/techStack/techStack.js`.

## Deployment

The site is deployed on Netlify. Pushing to the main branch triggers a new build.
