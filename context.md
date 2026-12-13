# Project Context

## Overview

This repository contains a personal portfolio website built with Next.js App Router. The UI uses React, TypeScript and JavaScript, Tailwind CSS, and Framer Motion. The project is organized so route entry points remain in `app/`, while reusable UI is grouped by domain under `components/`.

## Main areas

- `app/` — pages, nested route segments, the root layout, global styles, and API route handlers.
- `components/` — reusable layout, home, contact, payment, portfolio, and UI components.
- `db/` — numbered SQL migrations and the starter portfolio project seed.
- `lib/` — server-only database, authentication, and content access helpers.
- `scripts/` — database migration, admin setup, and project import commands.
- `public/img/` — images served from the `/img/...` URL path.
- `types/` — shared TypeScript declarations and types.

## Runtime and configuration

- Install dependencies with `npm install`.
- Start local development with `npm run dev`.
- Create a production build with `npm run build`, then serve it with `npm run start`.
- TypeScript path alias `@/*` maps to the repository root.
- The email route expects `EMAIL_USER` and `EMAIL_PASS` in the server environment.
- The donation page reads `NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY` for Flutterwave checkout.
- Admin authentication uses `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, and a random `AUTH_RATE_LIMIT_SECRET` of at least 32 bytes.

Do not commit environment secrets. Donation records are not persisted or verified server-side.

## Admin authentication

- The admin area is single-owner; there is no public registration.
- Apply the SQL migration with `npm run db:migrate`, then create the first admin interactively with `npm run auth:create-admin`.
- Copy `.env.example` to `.env.local`; for local development set `TURSO_DATABASE_URL=file:./.local-auth.db` and generate `AUTH_RATE_LIMIT_SECRET` with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. The Node setup scripts load `.env.local`.
- Sessions are stored in Turso and represented by an HTTP-only browser cookie. Admin route pages are protected by a server-side route-group layout.
- Configure Turso credentials and the rate-limit secret in the deployment environment. Do not commit `.env.local`.
- Deploy behind a reverse proxy/platform that supplies a trustworthy client IP header for the login rate limit.

## Site content dashboard

- After signing in at `/admin/login`, the protected `/admin` dashboard links to portfolio project management, blog publishing, and review moderation.
- Public portfolio items, published blog posts, and approved reviews are read from Turso. Draft posts and pending/rejected reviews are admin-only.
- Blog posts can be written with the admin WYSIWYG editor, including syntax-highlighted code blocks, inline images selected from `public/img/`, and direct uploads to a connected public Vercel Blob store. Rich text is stored in the existing blog body column; legacy plain-text posts remain supported, and articles inherit the site's Manrope font.
- To enable deployed uploads, create a public Vercel Blob store and connect it to this project. Uploaded files are publicly accessible by URL, including images attached to drafts. The upload route uses Vercel OIDC and `BLOB_STORE_ID` when available, or a server-only `BLOB_READ_WRITE_TOKEN`; never expose storage credentials to the browser. For local uploads, link the store to Development and pull its environment with `vercel env pull`.
- Apply all numbered migrations with `npm run db:migrate`. Existing portfolio items can be imported idempotently with `npm run db:seed-projects`.
- Project and blog cover images can use `public/img/` paths or validated public Vercel Blob URLs; content records store image URLs, not binary data.
- Review submissions are stored as pending until an admin approves them. Configure the database environment variables before using public content routes or admin tools.

## Extension guidance

Keep Next.js route files and route handlers inside `app/`. Add reusable components to the closest domain folder under `components/`; create another domain folder when a distinct feature area grows. Keep static files in `public/` and preserve their URL paths unless references are updated alongside a move.


## Question
When I say question, you are not required to make any code changes

## Review
When I say Review x or y, you are not required to make any code changes

## Implement
When I say Implement, review the request, read through features.md, patched_bugs.md and go ahead to implement, this avoids repeatiton of solved features and bugs

## Plan
When I say Plan, review the request, then give me an implementation plan