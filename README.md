# Sujithkumar P — Full Stack Developer

Extract the ZIP and open the folder containing package.json in Google Antigravity.
Install Node.js 22 or 24 LTS. In the integrated terminal run

    npm ci
    npm run dev

Open http://localhost:3000 or the local address printed in the terminal.
Scroll through the opening animation. Open a project card to read its case study.

## Editing

- Update project pages and GitHub links in content/projects.ts.
- Edit content/journey.ts, content/stack.ts, content/experience.ts and content/certifications.ts for the remaining sections.
- Edit headings in lib/i18n.tsx and contact details in app/page.tsx and lib/site.ts.
- Replace public/images/portrait.png to change the homepage photo.
- The included public/resume.pdf contains your phone number and email. Replace it with a redacted copy before publishing if desired.

## Production

Set NEXT_PUBLIC_SITE_URL to the public origin before building. Run npm run build and then npm start.
The build downloads Google fonts. This project adapts the supplied Gireesh portfolio template.
