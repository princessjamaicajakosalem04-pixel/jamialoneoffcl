# JAMIA.lone Site Notes

## Project Overview

This is a single-page artist landing site for JAMIA.lone. It promotes the
single "Elliot", introduces the Built, Not Born positioning, and gathers social
and community links in one deployable Netlify project.

## Architecture

- `src/routes/__root.tsx` defines the document shell and SEO metadata.
- `src/routes/index.tsx` contains the full homepage experience.
- `src/styles.css` contains the global Tailwind import plus custom site styles.
- `public/profile.webp` and `public/elliot-cover.jpg` are the local visual
  assets used by the page.

The project uses TanStack Start with file-based routing. There is currently
only one public route, `/`.

## Coding Conventions

- Keep route components small and data-driven when repeated UI appears, such as
  social link cards.
- Use local assets from `public/` for images referenced by routes.
- Prefer CSS variables in `src/styles.css` for color and shared visual tokens.
- Keep the page accessible with semantic sections, descriptive image alt text,
  and visible focus states.

## Non-Obvious Decisions

The supplied static HTML was adapted into the existing TanStack Start template
instead of being served as a standalone HTML file. This keeps the project aligned
with Netlify's generated build setup while preserving the requested content and
links.
