# Atomic Words — landing page

Landing page for **Atomic Words**, a spaced active-recall app for English vocabulary: one word and its
collocation at a time, reviewed before it fades, practised out loud.

Built with React 19 and Vite, deployed to GitHub Pages under `/atomic-words-site/`.

## Scripts

```bash
npm install        # install dependencies
npm run dev        # local dev server with hot reload
npm run build      # production build into dist/
npm run preview    # serve the production build locally
npm run lint       # ESLint
npm run deploy     # build and publish dist/ to GitHub Pages
```

## Where things live

```
src/
  App.jsx            page shell: theme, 390px preview, shop/cart state, section order
  data/              all copy-heavy content: personas, pricing, testimonials, FAQs, comparisons…
  sections/          one component per page section (Hero, Personas, Pricing, …)
    talk/            the four "Talk to us" forms and the Idea Board
  layout/            nav, footer, scroll progress bar, sticky mobile CTA
  shop/              merch shop view and cart drawer
  components/        shared pieces: Section, SectionHeader, Portrait, BrickLogo, Ticket
  hooks/             scroll reveal, count-up animation, mock form submit, helpers
  styles/            design tokens, base styles and one stylesheet per area (see index.css for order)
```

- **To change text, prices or people**, edit the files in `src/data/`. Section components only lay them out.
- **To change the look**, start with `src/styles/tokens.css` (colours, fonts, shadows). Dark mode overrides
  live in the same file.
- Theme and the 390px preview are driven by `data-theme` and `data-preview` attributes on `<html>`.

## What is still mock

This is a vision mockup: figures, testimonials and prices are sample data, and nothing is sent anywhere.

- Every form (import request, idea, comparison request, bug report, sign-up, 30-day reminder) only shows a
  confirmation. Forms that wait before confirming go through `src/hooks/useMockSubmit.js`, so wiring up a
  real backend starts there.
- Idea Board votes, new ideas, the comparison tracker and the cart reset when the page reloads.
- Audio clips and checkout are placeholders.
