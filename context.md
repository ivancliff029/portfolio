# Project Context

## Overview

This repository contains a personal portfolio website built with Next.js App Router. The UI uses React, TypeScript and JavaScript, Tailwind CSS, and Framer Motion. The project is organized so route entry points remain in `app/`, while reusable UI is grouped by domain under `components/`.

## Main areas

- `app/` — pages, nested route segments, the root layout, global styles, and API route handlers.
- `components/` — reusable layout, home, contact, payment, portfolio, and UI components.
- `public/img/` — images served from the `/img/...` URL path.
- `types/` — shared TypeScript declarations and types.

## Runtime and configuration

- Install dependencies with `npm install`.
- Start local development with `npm run dev`.
- Create a production build with `npm run build`, then serve it with `npm run start`.
- TypeScript path alias `@/*` maps to the repository root.
- The email route expects `EMAIL_USER` and `EMAIL_PASS` in the server environment.
- The donation page reads `NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY` for Flutterwave checkout.

Do not commit environment secrets. The review UI and donation flow currently contain placeholder/in-memory behavior; they are not backed by a persistent review or donation store.

## Extension guidance

Keep Next.js route files and route handlers inside `app/`. Add reusable components to the closest domain folder under `components/`; create another domain folder when a distinct feature area grows. Keep static files in `public/` and preserve their URL paths unless references are updated alongside a move.
