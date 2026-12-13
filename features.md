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
- Blog editing includes a WYSIWYG toolbar for emphasis, headings, lists, quotes, syntax-highlighted code blocks, links, and inline images selected from `public/img/` or uploaded directly to Vercel Blob; published content inherits the site's Manrope font.
- Public review submissions are validated and saved as pending; only approved reviews are shown publicly.

## Implementation notes

- The project uses Next.js App Router, React, TypeScript/JavaScript, Tailwind CSS, Framer Motion, and Vercel Analytics.
- Shared components are grouped under `components/` by responsibility; route-specific pages remain in `app/`.
- Donation confirmation currently logs a transaction record in the browser; it does not persist donation records or verify payment server-side.
- Admin content requires the Turso environment variables documented in `context.md`; run `npm run db:migrate`, create an initial admin account, and optionally run `npm run db:seed-projects` before signing in.
- Portfolio images are referenced by paths under `public/img/`; blog images can use those paths or public Vercel Blob URLs. The database stores metadata and URLs, not image binaries.
- Vercel Blob uploads are restricted to authenticated admins, approved image formats, a 10 MB per-image limit, and the `blog-images/` namespace.
