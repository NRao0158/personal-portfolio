# Nihal Rao — Engineering portfolio

Personal portfolio focused on UMD perception and robotics research, fault-tolerant backend systems, and public engineering projects. The experience and project facts follow the frozen v2.6 Robotics/CV and General SWE resumes.

## Run locally

Requires Node.js 22.12+ (24 recommended).

```bash
npm --prefix frontend ci
npm run dev
npm run check
npm run build
npm run preview
```

## Architecture

- **React + Vite + TypeScript** with self-hosted Geist and JetBrains Mono fonts (SIL Open Font License notices in `frontend/src/fonts`).
- `frontend/src/portfolio.ts` contains the verified experience, projects, and technical stack; `App.tsx` renders the homepage with native expandable case-study details.
- The production build renders the React homepage to static HTML, injects canonical metadata and social-image URLs, and generates the sitemap. Browser React hydration adds clipboard feedback; the site remains readable without JavaScript.
- Resume menu serves the two frozen PDFs. The legacy `resume.pdf` URL points to Robotics/CV.
- The previous inquiry form and its deployment endpoint are retired; email uses clipboard with a `mailto:` fallback. Legacy backend coursework is retained in the repository but is no longer served by Vercel.

## Deployment

Vercel builds from the root using `vercel.json` and publishes `frontend/dist`. The production origin defaults to the live portfolio URL; set `VITE_SITE_URL` and optionally `VITE_BASE_PATH` for other public hosts. Former project URLs redirect to the new featured-systems section.

No production secrets, database, or mail provider are needed to serve the portfolio.

To add a future research demo, replace the quick-link region in the engineering snapshot with an accessible, captioned self-hosted video. No fabricated demonstration is included.
