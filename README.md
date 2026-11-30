# Hack404: six 404 directions

Five independent, original 404 experiences built from scratch after the official sprint kickoff. Each has its own directory, local server or published preview, README, and real 404 routing behavior.

## First two concepts

### Pip's Lost & Found Office

**Live demo:** [pip-lost-found-office.localfrost16.chatgpt.site](https://pip-lost-found-office.localfrost16.chatgpt.site/)

Pip's lost-object metaphor turns the missing URL into a small story, while search, real shelves, the note drawer, and a clear home link help visitors recover their task.

- `pip-office/` — Cute world. Pip turns a broken address into a small lost object, offers real mini-site destinations, remembers repeat visits, and keeps a private note drawer.
- `url-seed/` — Old Computer world. The path grows a deterministic plant specimen, with a watering interaction, return-visit evolution, and hidden find. [Live demo](https://url-is-a-seed.localfrost16.chatgpt.site/)

## Three new directions

These are three more distinct visual and interaction concepts, informed by design studio research and visitor discussions. Each keeps the 404 status honest, makes the home route immediate, and connects the idea to useful destinations.

| Concept | Live demo | Core idea |
| --- | --- | --- |
| [Detour Atlas · Old Computer](creative-explorations/detour-atlas/) | [Open Wayline](https://hack404-wayline-atlas.localfrost16.chatgpt.site/) | A phosphor-green routing terminal plots the broken path and hides a dispatch in its closed stop. |
| [Address Press · Cute](creative-explorations/address-press/) | [Open Address Press](https://hack404-address-press.localfrost16.chatgpt.site/) | Each missing URL generates a saveable print with a tiny printer's mark to discover. |
| [Dead Air · Haunted](creative-explorations/dead-air/) | [Open Stillwave](https://hack404-stillwave.localfrost16.chatgpt.site/) | A silent, path-shaped last broadcast can be retuned; a hidden message waits at the end. |

Research notes, design principles, and the studio and Reddit references are in [`creative-explorations/design-research.md`](creative-explorations/design-research.md).

## Another submission candidate

### Repair Window — Insert Disk · Old Computer

An amber recovery dialog checks a recovered directory, then reconnects visitors with four small, working pages. Arrow keys, touch, or a click can browse the files; a handwritten note waits in the disk sleeve. The source and run instructions are in [`creative-explorations/repair-window/`](creative-explorations/repair-window/).

**Selected direction: Dead Air / Stillwave · Haunted.** This is the chosen submission direction: tune the silent last broadcast to reach a working page, then discover the night operator's final message. The live site is [Stillwave](https://hack404-stillwave.localfrost16.chatgpt.site/).

**Public source repository:** [github.com/karanrejuuu/hack404-final-entries](https://github.com/karanrejuuu/hack404-final-entries)

See each entry README for run instructions and deployment notes. The experiences are silent at rest and do not depend on remote services or third-party visual assets.

## AI disclosure

OpenAI Codex assisted with research, concept development, copywriting, implementation, and QA for Stillwave and Repair Window. Add any other AI tools used by the team before submission.

## Research notes

The official brief requires a chosen world, a real 404 for shallow and nested paths, a safe hidden interaction, a working escape route, silent-at-rest behavior, reduced-motion support, and honest AI and asset disclosure: [Hack404 official problem statement](https://hax.baby/hack404/problem).

Reddit discussions informed the interaction choices. People describe 404s as frustrating when the page gives no route back or useful search, while they respond well to distinctive content when the core task stays clear ([r/webdev discussion](https://www.reddit.com/r/webdev/comments/kbtlf4/should_we_care_about_the_uiux_of_our_404_pages/)). Another discussion warns that elaborate error pages can feel chaotic or insulting when someone only wants to recover their task ([r/ClaudeDesign discussion](https://www.reddit.com/r/ClaudeDesign/comments/1xl5u28/i_made_404_pages_that_dont_suck/)). That led to visible home links, real destination pages in Pip’s mini-site, and short opt-in interactions in both builds.
