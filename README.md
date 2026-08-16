# Rivaaj — E‑Invitation Builder

A block-based, animated, mobile-first digital invitation builder. Pick a template, add
sections and interactive elements, customize the content, preview it in a real phone
frame, then copy a shareable link — no account, no database.

## What's new in this pass

This was a visual/interaction upgrade on top of the working v1 architecture — nothing
in the block system, editor, or persistence layer was rebuilt.

- **Envelope, gift box and scratch card** were redesigned from scratch: layered SVG
  illustrations (wax seal that cracks apart, ribboned gift box, textured scratch
  surface), multi-stage physically-motivated opening sequences, a shared lightweight
  canvas particle system for celebration bursts and scratch dust, and full
  `prefers-reduced-motion` fallbacks.
- **Photo upload** replaces the old "paste an image URL" field — drag-and-drop or
  browse, client-side resize/compress to a data URL, instant preview, replace/remove.
- **All 10 sections** were restyled with a reusable decorative SVG primitive library
  (`components/blocks/decor/Ornaments.tsx`: Sparkle, Divider, FloralOrnament,
  CornerDecoration, FrameDecoration, StarBurst, SeamMarker) instead of plain cards.
- **Theme variables** (`--color-accent`, `--color-background`, etc., set in
  `ThemeScope`) give every decorative element one consistent source of truth.
- Date & Time's content model was split (`day` / `dayNumber` / `month`) so the day
  number can actually be set in large display type, matching the intended composition.

## Getting started

Requires Node.js 18.18+ (Node 20 recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000. The first build downloads five Google Fonts, so make sure
you have a normal internet connection the first time you run `npm run dev` or
`npm run build`.

- `/` — landing page, with a live tappable envelope demo
- `/create` — the builder (starts from the Classic Wedding template)
- `/invite/[id]?d=...` — a published invitation, rendered from the link itself

## How sharing works (no database)

Clicking **Generate Invitation Link** encodes the entire invitation as a `?d=` query
parameter, so the link is self-contained and opens correctly on any device — exactly
what's needed for sharing over WhatsApp. The builder also saves a copy to this
browser's `localStorage` as a convenience/fallback for the creator, but the `d`
parameter is the source of truth for anyone else opening the link.

Note: very large invitations (many pasted image URLs, long messages) will produce a
long link. That's a known trade-off of the no-backend prototype approach described in
the brief; a production version would swap this for a real datastore.

## Project structure

```
app/                       routes (landing, /create, /invite/[id])
components/builder/        editor chrome: block list, block editor, add-block menu,
                            mobile preview, publish panel
components/blocks/         the shared renderer + all 10 sections and 3 interactive
                            elements (used identically by the editor preview and the
                            published page — no separate "fake" preview)
lib/block-registry.ts      single source of truth for block metadata + default content
lib/invitation-reducer.ts  all add/remove/duplicate/reorder/update logic
lib/templates.ts           template definitions (one template, architecture supports more)
lib/invitation-storage.ts  localStorage + URL-encoding persistence
lib/fonts.ts                the 5 curated Google Fonts, loaded once as CSS variables
types/invitation.ts        the Invitation / InvitationBlock data model
```

## Tech

Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion · lucide-react.
No Redux, no database, no auth — React state (a single `useReducer`) is enough.

[![](https://mermaid.ink/img/pako:eNplUstuwjAQ_BVrD5wCqhPy8qFSSHhJ9NBya8LBYEMiJTZybJWH-PfmIWhpLVne2ZnZkaW9wk4yDgT2pfza5VRptPrIVCbai5oTpWttGBd6g4bDVzRJV6YqKIqWm9-qSUfGabREcU71Vp42z1SSrqlg__vT9N0Ulz_NWZrQOt9KqhgaoEjQ8lwX9VNg3AnnbeAAfUTzx4SkIxZp3HwLTU98Z3QhxYOe9r47nHVw2eRpuqU1f8qY9-QdLnoIFhxUwYDsaVlzCyquKtpiuLa6DHTOK54BaUrG99SUOoNM3BrfkYpPKSsgWpnGqaQ55I855sio5klBD4r-SLhgXMXSCA1kbPvdDCBXOAFxfHdk49AJsOdjFzu2a8EZCHZG4xcvCN0wDFzftR3_ZsGli8UjjD3suIHjemO_eSzgrNBSvfU70K3C7RsL7Jxs?type=png)](https://mermaid.live/edit?utm_source=chatgpt.com#pako:eNplUstuwjAQ_BVrD5wCqmPyPFQKCS-JHlpuTTgYbEikxEaOrfIQ_948BC2tJcs7OzM7srRX2EnGIYR9Kb92OVUarT4ylYn2ouZE6VobxoXeoOHwFU3SlakKiqLl5rdq0pFxGi1RnFO9lafNM5WkayrY__40fTfF5U9zlia0zreSKoYGKBK0PNdF_RQYd8J5GzhAH9H8MSHpiEUaN99C0xPfGV1I8aCnve8OZx1cNnmabmnNnzLmPXmHix6CBQdVMAj3tKy5BRVXFW0xXFtdBjrnFc8gbErG99SUOoNM3BrfkYpPKSsItTKNU0lzyB9zzJFRzZOCHhT9kXDBuIqlERrCsU26GRBe4QQh8ZyRjQPiY9fDDia2Y8EZQkxG4xfXD5wg8B3PsYl3s-DSxeIRxi4mjk8cd-w1jwWcFVqqt34HulW4fQMKWJxo)