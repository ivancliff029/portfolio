# Features

## Public experience

- Landing page with an animated hero, profile/about section, newsletter area, contact form, and shared navigation/footer.
- Portfolio page with project cards, category filtering, project imagery, and optional source/live links.
- Work-with-me service package listing and individual package detail routes.
- Client reviews page with a review form, star rating, and featured engineering firm links.
- Buy-me-a-coffee page with UGX donation amounts and Flutterwave checkout integration.

## Server endpoints

- `POST /api/send-email` sends contact-form submissions using Nodemailer and the configured Gmail account.
- The single-owner admin area uses Turso-backed password authentication, expiring server-side sessions, and a login rate limit.
- Admin accounts are created through a hidden-password interactive setup command; public registration is disabled.

## Implementation notes

- The project uses Next.js App Router, React, TypeScript/JavaScript, Tailwind CSS, Framer Motion, and Vercel Analytics.
- Shared components are grouped under `components/` by responsibility; route-specific pages remain in `app/`.
- Review submission currently provides client-side feedback only; it does not persist or retrieve reviews.
- Donation confirmation currently logs a transaction record in the browser; it does not persist donation records or verify payment server-side.
- Admin authentication requires the Turso environment variables documented in `context.md`; run the database migration and create an initial admin account before signing in.
