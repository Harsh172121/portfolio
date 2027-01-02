<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Harsh172121/portfolio/main/images/logo.svg">
  <img alt="Harsh Darji Logo" src="images/logo.svg" width="80" align="right">
</picture>

# Harsh Darji — Portfolio

> Full-Stack Developer in Ahmedabad | Software Developer Intern at Moltech Solutions
>
> Live: https://okharshdarji.vercel.app/

Personal portfolio website showcasing my projects, skills, experience, and freelancing work. Built with vanilla HTML, CSS, and JavaScript with a Node.js serverless backend (Vercel function) for the contact form.

## Sections

- **Home** — Profile, typed role animation, social links, resume
- **Experience** — Software Developer Intern at Moltech Solutions Pvt. Ltd. (from 4 January 2027), Freelance Web Developer at Revonis (Jul 2026 - Dec 2026)
- **Skills** — Bento-grid layout with category filters, proficiency bars, soft skills
- **GitHub** — Live stats, contribution streak, contribution snake
- **Projects** — SAL Education (attendance system)
- **Freelancing** — Nirmaan Academy Digital Platform, Ambica Travels
- **Volunteering** — Anchoring at SAL College Induction Program
- **Education** — B.E., Diploma, SSC with coursework
- **Contact** — Contact form with email via Gmail SMTP

## Tech Stack

**Frontend:** HTML5, CSS3 (vanilla), JavaScript (ES6), AOS, Google Fonts
**Backend:** Node.js Vercel serverless function (`api/contact.js`) + nodemailer (Gmail SMTP)
**Hosting:** Vercel (https://okharshdarji.vercel.app/)

## Features

- Dark/white mode with green (#4ade80) accent
- Hanging Moltech ID card with holo tilt, target cursor, click spark
- Rotating/blur hero text, multilingual stairs preloader, ambient music button
- Fully responsive design
- SEO optimized with structured data, sitemap, and robots.txt
- Contact form with email delivery

## Getting Started

The site is static HTML/CSS/JS plus one serverless function. Pushes to `main`
auto-deploy on Vercel.

## Contact form backend

`api/contact.js` (Node.js) receives form submissions and emails them via
Gmail SMTP (nodemailer). To enable sending:

1. Turn on 2-Step Verification for the Google account.
2. Create an App Password: myaccount.google.com → Security →
   2-Step Verification → App passwords (name it "portfolio").
3. Set `GMAIL_USER` and `GMAIL_APP_PASSWORD` in Vercel project environment
   variables (never commit the App Password).

Without those variables the function returns `503 not_configured`.

## Environment Variables

| Variable | Description |
|---|---|
| `GMAIL_USER` | Gmail address that sends submissions (darjih460@gmail.com) |
| `GMAIL_APP_PASSWORD` | Google App Password (16 characters, not the account password) |
| `CONTACT_TO_EMAIL` | Inbox that receives submissions (default: darjih460@gmail.com) |

## License

MIT
