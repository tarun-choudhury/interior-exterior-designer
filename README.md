Developed by Tanmoy Choudhury (tanmoy-OG) Full Stack

# Interior Exterior Designer

The website for Interior Exterior Designer: a landing page, a catalogue of past
work by category with an order-by-email popup, and a small admin area to add, edit and
delete catalogue items.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack) with React 19 and
  TypeScript
- Tailwind CSS 3, with the old Kutty class names (`btn`, `form-input`, `spinner`...) kept in `src/app/globals.css`
- Zustand for client state, axios for API calls, react-hot-toast for toasts
- MongoDB through Mongoose (models are plain JS in `src/models/`)
- Cloudinary for item images. The admin pages upload them straight from the
  browser with a signature from `/api/items/sign-upload`, so item requests stay
  small JSON (Vercel caps request bodies at 4.5 MB)
- Resend for order and enquiry emails
- `jose` JWTs in an httpOnly cookie for the admin login

## Setup

Needs Node.js 20.9 or newer. Yarn 1 is pinned in `package.json`, so run it
through Corepack, which ships with Node:

```bash
corepack yarn install
cp .env.example .env.local   # then fill in the values
corepack yarn dev
```

The site runs at http://localhost:3000. The admin pages are `/login`,
`/create-items`, `/delete-items` and `/edit-item/<id>` (opened from the
`/delete-items` list).

If you enable Corepack once (`corepack enable`), plain `yarn` works too.

## Scripts

| Script            | What it does                                       |
| ----------------- | -------------------------------------------------- |
| `yarn dev`        | Start the dev server                               |
| `yarn build`      | Production build (also type-checks)                |
| `yarn start`      | Serve the production build                         |
| `yarn lint`       | ESLint with the flat config in `eslint.config.mjs` |
| `yarn lint:fix`   | ESLint with `--fix`                                |
| `yarn format`     | Check formatting with Prettier                     |
| `yarn format:fix` | Format everything with Prettier                    |

`next build` no longer runs ESLint, so run `yarn lint` and `yarn format` before
you push.

## Environment variables

Copy `.env.example` to `.env.local`. Every variable the code reads:

| Variable                   | Used for                                                                                         |
| -------------------------- | ------------------------------------------------------------------------------------------------ |
| `MONGO_URI`                | MongoDB connection string                                                                        |
| `EMAIL`                    | Admin login email, and where orders go when `ORDER_EMAIL_TO` is unset                            |
| `PASSWORD`                 | Admin login password                                                                             |
| `TOKEN_SECRET`             | Secret that signs the admin login token                                                          |
| `RESEND_API_KEY`           | Resend API key with Sending access                                                               |
| `EMAIL_FROM`               | Sender, defaults to `Interior Exterior Designer <onboarding@resend.dev>`                         |
| `ORDER_EMAIL_TO`           | Where order and enquiry emails go, defaults to `EMAIL`                                           |
| `CLOUDINARY_URL`           | `cloudinary://api_key:api_secret@cloud_name`, read by the Cloudinary SDK to sign uploads         |
| `NEXT_PUBLIC_SITE_URL`     | Optional, replaces the site address. Production already uses `https://www.interior-designers.in` |
| `GOOGLE_SITE_VERIFICATION` | Optional, the code from Search Console's HTML tag, when the domain isn't verified through DNS    |

## Order emails

`/api/email` sends order and enquiry emails to the business through
[Resend](https://resend.com). The customer's address is the reply-to, so
replying from the inbox goes straight to them. `src/helpers/enquiry-email.ts`
builds the email, as HTML and plain text. An item's photo is only shown when it
is one of our own uploads, so `CLOUDINARY_URL` has to be set.

1. Create a free Resend account with the business owner's email address.
2. Make an API key at resend.com/api-keys with Sending access, and set it as
   `RESEND_API_KEY`.
3. Until a domain is verified, leave `EMAIL_FROM` unset (or set it to the
   default `onboarding@resend.dev` sender) and set `ORDER_EMAIL_TO` to the
   Resend account's own address. Resend's test sender delivers only to that
   address and refuses any other.
4. Later, once the domain is back, add it at resend.com/domains, add the DNS
   records it lists and wait until it shows as verified. Then set `EMAIL_FROM`
   to an address on it, such as
   `Interior Exterior Designer <orders@your-domain>`. `ORDER_EMAIL_TO` can
   then be any inbox.

## Deploying to Vercel

1. Import the repository in Vercel. It detects Next.js, so the default build
   settings work.
2. Under Settings → Environment Variables add `MONGO_URI`, `EMAIL`,
   `PASSWORD`, `TOKEN_SECRET`, `RESEND_API_KEY`, `ORDER_EMAIL_TO` and `CLOUDINARY_URL`
   (see Order emails above).
3. Deploy. Previews and local builds are `noindex` with a `robots.txt` that
   blocks every crawler. Only the production deployment is open to search
   engines, and it uses `https://www.interior-designers.in` for canonical
   links, the sitemap and structured data.

The bare domain redirects to `www`, so if you ever set `NEXT_PUBLIC_SITE_URL`,
include the `www`. The value is built into the pages, so a change needs a new
deployment.

Keep access to System Environment Variables enabled in the project settings.
`src/helpers/site.ts` reads `NEXT_PUBLIC_VERCEL_ENV` to tell production from
previews, and without it production would be `noindex` too.

## Search engines

- Titles, descriptions and the text of the category pages are in
  `src/assets/json/categories.json`. Update `updated` in that file when you
  change the text, the sitemap uses it as the last change date.
- `src/helpers/structured-data.ts` describes the business to Google. Opening
  hours and the Google, Facebook and IndiaMart links go in the two lists at the
  top of that file.
- A new category needs an entry in both `links.json` and `categories.json`.
- The sitemap is at `/sitemap.xml`. Submit it once in Google Search Console.

## Migrations

`scripts/migrate-items.mjs` brings existing items up to the current shape. It
turns string prices (`'899'`, `'₹ 12,500'`, `'500/-'`) into numbers and fills
`images` from `image_url` and `public_id` for items saved before items had
several images. It only touches items that still need it, so it's safe to run
more than once. Prices it can't read are listed for you to fix by hand.

```bash
node --env-file=.env.local scripts/migrate-items.mjs --dry-run
node --env-file=.env.local scripts/migrate-items.mjs
```

Back up the database first (for example with `mongodump`). The old
`categories` collection is no longer used and can be dropped by hand.

## Project layout

- `src/app/`: pages, one per route, and API routes under
  `src/app/api/<resource>/<verb>-<resource>/route.ts`
- `src/components/<area>/`: components grouped by the page area that uses them
- `src/hooks/`: one hook per API call
- `src/global/`: Zustand stores
- `src/helpers/`: server helpers (token, rate limit, image upload)
- `src/lib/`: configured SDK clients
- `src/database/db-config.ts`: the cached MongoDB connection
- `src/models/`: Mongoose models
- `src/proxy.ts`: guards the admin pages and the admin API writes
