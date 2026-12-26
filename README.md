<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Harsh172121/portfolio/main/images/logo.svg">
  <img alt="Harsh Darji Logo" src="images/logo.svg" width="80" align="right">
</picture>

# Harsh Darji — Portfolio

> Full Stack Developer | MERN Stack | Mobile & Web Applications

Personal portfolio website showcasing my projects, skills, experience, and freelancing work. Built with vanilla HTML, CSS, and JavaScript with a Node.js serverless backend (Vercel function) for the contact form.

## Sections

- **Home** — Profile, typed role animation, social links, resume
- **Experience** — Software Developer Intern at Moltech Solutions Pvt. Ltd. (joining Jan 2027), Freelance Web Developer at Revonis (Jul 2026 - Dec 2026)
- **Skills** — Bento-grid layout with category filters, proficiency bars, soft skills
- **GitHub** — Live stats, contribution streak, contribution snake
- **Projects** — SAL Education (attendance system)
- **Freelancing** — Nirmaan Academy Digital Platform, Ambica Travels
- **Volunteering** — Anchoring at SAL College Induction Program
- **Education** — B.E., Diploma, SSC with coursework
- **Contact** — Contact form with email via Resend

## Tech Stack

**Frontend:** HTML5, CSS3 (vanilla), JavaScript (ES6), AOS, Google Fonts
**Backend:** Node.js Vercel serverless function (`api/contact.js`) + Resend
**Hosting:** Vercel (https://okharshdarji.vercel.app/)

## Features

- Dark theme with green (#4ade80) accent
- Custom cursor & particle canvas background
- 3D tilt cards & scroll-triggered animations
- Interactive developer terminal widget
- Fully responsive design
- SEO optimized with structured data, sitemap, and robots.txt
- Contact form with email delivery

## Getting Started

The site is static HTML/CSS/JS plus one serverless function. Pushes to `main`
auto-deploy on Vercel.

## Contact form backend

`api/contact.js` (Node.js) receives form submissions and emails them via the
Resend API. Set `RESEND_API_KEY` in Vercel project environment variables to
enable sending; without it the function returns `503 not_configured`.

## Environment Variables

| Variable | Description |
|---|---|
| `RESEND_API_KEY` | Resend API key for sending contact-form email |
| `CONTACT_TO_EMAIL` | Inbox that receives submissions (default: darjih460@gmail.com) |
| `CONTACT_FROM` | Optional sender (default: onboarding@resend.dev) |

## License

MIT
