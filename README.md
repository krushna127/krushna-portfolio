# Krushna Bhutare — Portfolio

Personal portfolio of **Krushna Sanjay Bhutare**, an aspiring Data Scientist and Machine Learning Developer studying Computer Engineering at MES Wadia College of Engineering, Pune.

## Tech stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion
- Three.js / React Three Fiber (interactive 3D hero with a static fallback for mobile, reduced motion and devices without WebGL)
- Resend (contact form email delivery)

## Getting started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Environment variables

The contact form sends email through [Resend](https://resend.com). Without these, the form validates input and shows a message asking visitors to email directly.

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, to send email | Resend API key |
| `CONTACT_FROM_EMAIL` | No | Sender address on a Resend-verified domain (defaults to `onboarding@resend.dev`) |
| `CONTACT_TO_EMAIL` | No | Inbox that receives messages (defaults to the profile email) |

## Editing content

All portfolio content (profile, skills, experience, projects, education, certifications) lives in `lib/data.ts`. Replace the placeholder project GitHub links there once repository URLs are available.
