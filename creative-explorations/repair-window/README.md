# Repair Window — Insert Disk · Old Computer

An amber-phosphor recovery utility treats a broken address like a missing entry on a floppy disk. Run a visible directory check, browse the pages that survived with mouse, touch, or arrow keys, and find a handwritten note tucked in the sleeve. The small error window nods to old desktop dialogs without borrowing an operating system's logo or exact interface.

## Run locally

```sh
npm start
```

Open `http://127.0.0.1:4177/`. To see the actual error response, open `/nope` or `/lost/inside/the-index`; the server returns the custom error document with HTTP 404 for both. Existing pages are `/`, `/about`, `/directory`, and `/readme`.

## Interactions and access

- Choose **Recover index** or press **R** to run the disk check.
- Use **↑ / ↓** to move through recovered pages; **Enter** opens the focused link.
- Use **Back one step** to return through browser history; the persistent home link works even with no history.
- The disk-sleeve note can be opened with mouse, keyboard, or touch.
- No audio, tracking, external assets, or external runtime dependencies. Reduced-motion preferences are respected.

## Sprint and asset disclosure

Created for Hack404 Transmission #002, 29–30 November 2026, in the Old Computer world. Original concept, code, copy, styles, and vector icon; no third-party assets. OpenAI Codex assisted with research, concept development, copywriting, implementation, and quality checks. Add any other tools used by the team before submission.
