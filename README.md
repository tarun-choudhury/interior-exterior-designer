Developed by Tanmoy Choudhury (tanmoy-OG) Full Stack

# Interior Exterior Designer

The website for Interior Exterior Designer: a landing page, a catalogue of past
work by category with an order-by-email popup, and a small admin area to add and
delete catalogue items.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack) with React 19 and
  TypeScript
- Tailwind CSS 3 with the [Kutty](https://kutty.netlify.app/) plugin
- Zustand for client state, axios for API calls, react-hot-toast for toasts
- MongoDB through Mongoose (models are plain JS in `src/models/`)
- Cloudinary for item images
- SendGrid for order emails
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
`/create-items` and `/delete-items`.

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

| Variable           | Used for                                                                                        |
| ------------------ | ----------------------------------------------------------------------------------------------- |
| `MONGO_URI`        | MongoDB connection string                                                                       |
| `EMAIL`            | Admin login email, and the SendGrid sender and recipient for orders (must be a verified sender) |
| `PASSWORD`         | Admin login password                                                                            |
| `TOKEN_SECRET`     | Secret that signs the admin login token                                                         |
| `SENDGRID_API_KEY` | SendGrid API key with Mail Send access                                                          |
| `CLOUDINARY_URL`   | `cloudinary://api_key:api_secret@cloud_name`, read by the Cloudinary SDK                        |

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
