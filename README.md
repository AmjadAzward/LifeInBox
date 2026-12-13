<div align="center">

![LifeInbox banner](assets/banner.svg)

[![Live on Vercel](https://img.shields.io/badge/Live_demo-Vercel-142357?style=for-the-badge&logo=vercel)](https://lifeinbox-amjad.vercel.app)
![Next.js](https://img.shields.io/badge/Next.js-14-111827?style=for-the-badge&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-087F67?style=for-the-badge&logo=supabase&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-036985?style=for-the-badge&logo=tailwindcss&logoColor=white)

**Turn bills, appointment emails and travel documents into reminders you can check off.**

[Try the demo](https://lifeinbox-amjad.vercel.app) · [Features](#features) · [Local setup](#local-setup)

</div>

## Preview

[![LifeInbox showing four sample reminders with the electricity bill checked off](assets/inbox.png)](https://lifeinbox-amjad.vercel.app)

The public demo uses sample data. Check off a reminder to update the progress bar, then select **Reset demo** or refresh to start over.

## Features

With the backend and delivery services configured, LifeInbox lets you

- Capture dates and next steps from images, PDFs, emails and notes.
- Keep supporting documents in private Supabase storage.
- Schedule reminders by category and receive them by email or browser notification.

## Local setup

Run the demo with Node.js and npm.

```sh
git clone https://github.com/AmjadAzward/LifeInBox.git
cd LifeInBox
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

### Enable accounts and reminders

1. Apply every SQL file in [supabase/migrations](supabase/migrations) in filename order.
2. Copy the settings from [.env.example](.env.example) into `.env.local`. Set the app URL, Supabase URL, anonymous key and server-only service role key.
3. For Google sign-in, enable the provider in Supabase and allow your app’s `/auth/callback` URL.
4. Configure extraction, email and Web Push credentials as needed. Schedule a POST to `/api/cron/reminders` every minute with the header `Authorization: Bearer <CRON_SECRET>`.
5. Restart the dev server. For Vercel, set the same variables in project settings and redeploy.

Run `npm run typecheck`, `npm test`, `npm run lint` and `npm run build` to verify changes.
