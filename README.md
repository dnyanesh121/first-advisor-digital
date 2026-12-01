# First Advisors Digital — Next.js + TypeScript

Static marketing website converted to a Next.js 15 App Router project with TypeScript. Original content, copy, illustration helpers and styling were preserved from `First Advisors Digital Website`; the source in Downloads was not modified.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `app/` — App Router pages: home, services (listing + 8 dynamic service pages), case studies, about, blog + 10 articles, free audit, contact, partners, careers, legal, 404.
- `components/` — shared client shell (header, drawer, footer, modals, forms, testimonial slider), filters, article tools, legal tabs, scroll reveal.
- `lib/data.ts` — all site copy/config converted from `assets/js/data.js` plus helpers from `core.js`.
- `lib/art.ts`, `lib/mktart.ts`, `lib/ui.ts` — original SVG art, marketing illustrations and reusable HTML helpers converted to TypeScript.
- `app/globals.css` — original `site.css` ported as-is.
- `public/favicon.svg` — original favicon.

## Notes

- Form submissions are frontend-only validation and success states, matching the original static site. Connect to an API/CRM before launch.
- Placeholder text such as `[year]`, `[X]`, `[add]` is preserved from the source and highlighted with the original `.ph` styling. Replace with verified details before publishing.
- Testimonials, case-study results and legal documents are draft placeholders from the source; use real approved content and lawyer review before launch.
