# Features

## Public experience

- Landing page with an animated hero, profile/about section, newsletter area, contact form, and shared navigation/footer.
- Portfolio page with database-backed project cards, category filtering, project imagery, and optional source/live links.
- Public blog listing and article pages for published posts.
- Work-with-me service package listing and individual package detail routes.
- Client reviews page with a review form, star rating, featured engineering firm links, and approved reviews.
- Buy-me-a-coffee page with UGX donation amounts and Flutterwave checkout integration.

## Server endpoints

- `POST /api/send-email` sends contact-form submissions using Nodemailer and the configured Gmail account.
- The single-owner admin area uses Turso-backed password authentication, expiring server-side sessions, and a login rate limit.
- Admin accounts are created through a hidden-password interactive setup command; public registration is disabled.
- Protected admin dashboard supports portfolio project create/edit/delete and visibility controls, blog draft/publish/edit/delete, and review approval/rejection/deletion.
- Blog editing includes a WYSIWYG toolbar for emphasis, headings, lists, quotes, syntax-highlighted code blocks, links, and inline images selected from `public/img/`; published content inherits the site's Manrope font.
- Public review submissions are validated and saved as pending; only approved reviews are shown publicly.

## Implementation notes

- The project uses Next.js App Router, React, TypeScript/JavaScript, Tailwind CSS, Framer Motion, and Vercel Analytics.
- Shared components are grouped under `components/` by responsibility; route-specific pages remain in `app/`.
- Donation confirmation currently logs a transaction record in the browser; it does not persist donation records or verify payment server-side.
- Admin content requires the Turso environment variables documented in `context.md`; run `npm run db:migrate`, create an initial admin account, and optionally run `npm run db:seed-projects` before signing in.
- Portfolio and blog images are referenced by paths under `public/img/`; the database stores metadata and image paths, not binary files.
- Inline blog images are limited to the existing site image library; image upload/storage is not configured.
