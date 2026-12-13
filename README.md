<div align="center">

![LifeInbox banner](assets/banner.svg)

[![Live on Vercel](https://img.shields.io/badge/Live_site-Vercel-142357?style=for-the-badge&logo=vercel)](https://lifeinbox-amjad.vercel.app)
![Next.js](https://img.shields.io/badge/Next.js-14-111827?style=for-the-badge&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-087F67?style=for-the-badge&logo=supabase&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-036985?style=for-the-badge&logo=tailwindcss&logoColor=white)

**Keep track of bills, appointments and deadlines in one private inbox.**

[Open LifeInbox](https://lifeinbox-amjad.vercel.app) · [Overview](#overview) · [Quick start](#quick-start)

</div>

---

## Overview

Upload a bill, save a booking or type a note. LifeInbox keeps the document with its due date and shows what needs attention today.

[![LifeInbox dashboard showing a bill due today and an upcoming dental appointment and return deadline](assets/dashboard.png)](https://lifeinbox-amjad.vercel.app)

| View | What you can do |
| --- | --- |
| **Home** | Review urgent items and upcoming deadlines. |
| **Calendar** | See appointments, renewals and payment dates together. |
| **Documents** | Find the original PDF or image in private Supabase storage. |
| **Settings** | Choose when to receive email and browser reminders. |

## Quick start

Use Node.js, npm and a Supabase project.

```sh
git clone https://github.com/AmjadAzward/LifeInBox.git
cd LifeInBox
npm ci
cp .env.example .env.local
```

1. Apply the [database migrations](supabase/migrations) in filename order.
2. In `.env.local`, set `NEXT_PUBLIC_APP_URL` to `http://localhost:3000` and fill in the Supabase URL, anonymous key and server-only service role key.
3. Allow `http://localhost:3000/auth/callback**` in Supabase Auth. Run `npm run dev` and open [localhost:3000](http://localhost:3000).

<details>
<summary><strong>Vercel and optional services</strong></summary>

- Set the same variables in Vercel using your production URL. Update the Supabase Auth site URL and allowed callback URLs, then redeploy.
- For Google sign-in, enable the provider in Supabase and set `NEXT_PUBLIC_GOOGLE_AUTH_ENABLED=true`.
- See [.env.example](.env.example) for document extraction, email and Web Push settings. To deliver reminders, schedule a POST to `/api/cron/reminders` every minute with the header `Authorization: Bearer <CRON_SECRET>`.

</details>
