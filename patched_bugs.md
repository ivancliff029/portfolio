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
