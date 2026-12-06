# AGENTS.md — BuddyBridge

## Project Overview

BuddyBridge ([buddybridge.us](https://buddybridge.us)) is a marketplace connecting seniors with teen volunteers for everyday help. It's an MVP with 3-5 volunteers where admin manually coordinates requests via email.

## Tech Stack

- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- Formspree (form submissions are emailed to the admin)
- Hosted on Vercel (Vercel Analytics)
- Bun as package manager (`bun install`, `bun dev`, `bun run build`); Next.js still runs on Node
- Sentry error tracking (disabled when DSN unset; never collects request bodies — they contain seniors' addresses)
- lucide-react icons; fonts Figtree (UI) and Newsreader (headlines) via `next/font`

## Data

There is no database. The site has a handful of volunteers and the admin coordinates everything by email.

- Volunteers live in `lib/volunteers.ts`. Add a profile there (photo in `public/`) when someone signs up.
- The help request and volunteer signup forms post straight from the browser to Formspree (`lib/formspree.ts`), which emails the admin; nothing is stored. If sending fails, the form shows an error so the submission is never silently lost.
- Pilot gallery photos are whatever images sit in `public/pilot/`, sorted by filename.

## Commits

Do not add AI co-author trailers or "Generated with" lines to commits or PR descriptions.
