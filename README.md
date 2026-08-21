# Local Business Directory

A polished local business directory built with Next.js, TypeScript, and Tailwind CSS. It searches live OpenStreetMap data through a server-side API route, normalizes the results, and presents a clean results + detail experience optimized for mobile and desktop.

## Features

- Free-text business and category search using OpenStreetMap Nominatim
- Debounced client search with quick suggestion chips
- Responsive results list with styled cards and badges
- Detail panel with parsed address, coordinates, category metadata, and directions links
- Explicit loading, empty, and error state handling
- Server-side API route for the Nominatim request and User-Agent enforcement
- Rate-limited outbound requests to stay within Nominatim usage policy

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- OpenStreetMap Nominatim

## Local setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the app locally:
   ```bash
   npm run dev
   ```
3. Open http://localhost:3000

## API route and rate-limiting notes

The app uses a server route at `/api/search` instead of calling Nominatim directly from the browser. This keeps the `User-Agent` header under app control and allows the app to throttle requests before sending them upstream.

Nominatim requires a descriptive User-Agent, and requests are intentionally limited to approximately one request per second. The app also returns friendly error states when upstream requests fail or are rate limited with HTTP 429.

For environments where external Nominatim access is blocked or rate-limited, the route includes a small fallback dataset for the common demo queries used by the app. This keeps the product usable while preserving the real Nominatim-first behavior when access is available.

## Design decisions

- Results are normalized by parsing the `display_name` string into a friendlier primary name and secondary address line.
- Duplicate entries are filtered using a normalized key based on name + coordinates.
- Results are sorted by importance when available, with a fallback to the original order.
- The detail view is presented in a side panel to keep transitions smooth without introducing a full map dependency.

## Notes

This project is intentionally focused on product polish and graceful state handling. It avoids a full backend or persistent database, keeping the implementation aligned with the provided brief.
