# BuddyBridge

**[buddybridge.us](https://buddybridge.us)**

A marketplace-style platform connecting seniors with trusted teen volunteers for everyday help — tech setup, household tasks, companionship, and more. Built as an MVP with manual admin coordination.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4
- **Email:** Resend
- **Hosting:** Vercel (Analytics + Speed Insights)
- **Package manager:** Bun
- **Validation:** Zod
- **Spam protection:** Cloudflare Turnstile
- **Error tracking:** Sentry

## Development

```bash
bun install
cp .env.example .env.local   # fill in keys
bun dev                      # http://localhost:3000
bun run typecheck
bun run email                # preview email templates
```

## Project Structure

```
app/
  page.tsx                        # Landing page
  about/ our-story/ conduct/      # Content pages
  walk-with-buddy/page.tsx        # Walk with Buddy program
  helpers/page.tsx                # Browse volunteers
  pilot/
    page.tsx                      # Pilot stats + gallery (reads public/pilot/)
    pilot-client.tsx              # Masonry grid + lightbox
  volunteer/signup/page.tsx       # Volunteer signup form
  request/success/page.tsx        # Request confirmation
  actions/
    request-help.ts               # Server action: email a help request to the admin
    volunteer-signup.ts           # Server action: email a signup (with photo) to the admin
components/                       # Header, Footer, PageHeader, VolunteerCard, RequestHelpModal, ...
emails/                           # React Email templates
lib/
  volunteers.ts                   # The volunteer list
  resend.ts                       # Resend client (lazy init)
  validation.ts                   # Zod schemas for form input
public/
  pilot/                          # Drop pilot gallery photos here
```

## How It Works

1. **Seniors** browse volunteers at `/helpers` and send a help request
2. **Admin** gets the request by email and coordinates with the volunteer and the senior
3. **Volunteers** sign up at `/volunteer/signup`; the admin gets their details and photo by email and adds them to `lib/volunteers.ts`

## Adding pilot photos

Put JPG, PNG, WebP or AVIF files in `public/pilot/`. They show in filename order (`01-…`, `02-…`), so prefix names with numbers to control it.
