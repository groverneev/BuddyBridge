# AGENTS.md — BuddyBridge

## Project Overview

BuddyBridge ([buddybridge.us](https://buddybridge.us)) is a marketplace connecting seniors with teen volunteers for everyday help. It's an MVP with 3-5 volunteers where admin manually coordinates requests via email.

## Tech Stack

- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- Resend (email notifications to admin)
- Hosted on Vercel (Vercel Analytics)
- Bun as package manager (`bun install`, `bun dev`, `bun run build`); Next.js still runs on Node
- Zod validates all server action input (`lib/validation.ts`)
- React Email templates for notifications (`emails/`, preview with `bun run email`)
- Cloudflare Turnstile spam check on public forms (skipped when keys are unset)
- Sentry error tracking (disabled when DSN unset; never collects request bodies — they contain seniors' addresses)
- lucide-react icons; fonts Figtree (UI) and Newsreader (headlines) via `next/font`

## Data

There is no database. The site has a handful of volunteers and the admin coordinates everything by email.

- Volunteers live in `lib/volunteers.ts`. Add a profile there (photo in `public/`) when someone signs up.
- The help request and volunteer signup forms only send an email to `ADMIN_EMAIL` via Resend; nothing is stored. If the email fails, the form shows an error so the submission is never silently lost.
- Pilot gallery photos are whatever images sit in `public/pilot/`, sorted by filename.

## Commits

Do not add AI co-author trailers or "Generated with" lines to commits or PR descriptions.
