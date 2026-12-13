# Patched Bugs and Maintenance Changes

## 2026-12-13 — Component structure and route imports

- Moved reusable components out of the route tree into domain folders under `components/`, keeping Next.js routes and URL behavior in `app/`.
- Updated route imports to use the configured `@/` path alias so component locations are independent of route depth.
- Removed stale, nonexistent file paths from the TypeScript `include` list and updated entries for the relocated JavaScript components.

No runtime behavior bug fixes were included in this structural maintenance change.

## 2026-12-13 — Profile section cleanup

- Reframed the profile as software engineering, removed the experience-year counters and technology-specific claims, and simplified the profile copy and layout.
- Set the profile photo to a consistent portrait frame and removed its overlapping badge.
- Updated portfolio descriptions and skill labels to remove the requested references.

## 2026-12-13 — Hero and profile presentation

- Removed the padded card border around the profile image.
- Simplified the homepage hero copy and removed the pill border, decorative dot, and secondary focus panel.

## 2026-12-13 — Admin authentication

- Added a Turso schema for the single admin account, hashed server-side sessions, and time-windowed login rate limits.
- Added a password sign-in flow, protected all admin routes behind a server-side layout, and added sign-out and an interactive admin bootstrap command.
- Added password hashing tests and database migration/setup documentation.

## 2026-12-13 — Content dashboard

- Added repeatable numbered migrations for projects, blog posts, tags/categories, and moderated reviews.
- Replaced the hardcoded portfolio list with database-backed projects and added an idempotent import for the existing portfolio items.
- Added protected project/blog CRUD, draft and publish controls, review moderation, and public blog/review views.
- Fixed production prerendering of database-backed routes by rendering them on demand, and corrected the shared mobile navigation's server/client hydration mismatch.
- Added isolated database tests for migrations, project import idempotence, publication visibility, and review approval visibility.
- Aligned blog form browser constraints with server-side field requirements and clarified that cover images must use a local `/img/...` path.
- Added a confirmation prompt before blog posts are permanently deleted from the admin list.
- Added fixed-font rich-text blog editing and safe structured-content rendering while preserving support for existing plain-text posts.
- Added matching client/server rich-content validation so short or invalid article content produces a field-specific form message.
- Added syntax-highlighted code blocks with language selection and inline image insertion from the existing `public/img/` library.
- Added authenticated direct-to-Vercel-Blob uploads for blog images, with short-lived scoped upload URLs, image type/size restrictions, strict URL validation, and support for rendering Blob-hosted images.
