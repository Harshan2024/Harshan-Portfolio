# Harshan AI Engineer Portfolio

A premium futuristic portfolio website for Harshan, built with Next.js App Router, React, TypeScript, Tailwind CSS, and Framer Motion.

## Stack

- Next.js latest App Router
- React and TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React icons

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Vercel Deployment

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Add the environment variables listed below in Vercel Project Settings.
4. Keep the default Next.js build settings.
5. Deploy.

## EmailJS Contact Form

The contact form uses EmailJS for frontend-only message delivery to `tuty.ramajeyam@gmail.com`.

1. Create an EmailJS account and connect an email service.
2. Create an email template with these variables:

```text
from_name
from_email
message
to_email
```

3. Copy `.env.example` to `.env.local` and add your EmailJS values:

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

4. Add the same variables in Vercel before deploying.

## Folder Architecture

```text
app/
  globals.css
  layout.tsx
  page.tsx
components/
  Portfolio.tsx
lib/
  data.ts
```

## Personalization

- Update contact placeholders in `components/Portfolio.tsx`.
- Replace `/Harshan-Resume.pdf` with the final resume file inside `public/`.
- Add the official portfolio photo at `public/profile-photo.jpg`. The hero uses this file through the optimized Next.js Image component.
- The live GitHub section defaults to `Harshan2024`. Set `NEXT_PUBLIC_GITHUB_USERNAME` to change it later.
- Optional: add `GITHUB_TOKEN` in Vercel environment variables to fetch true pinned repositories through GitHub GraphQL. Without a token, the portfolio uses a cached top-repository fallback.
