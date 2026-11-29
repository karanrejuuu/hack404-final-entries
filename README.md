# Hack404: two final entries

Two independent, original 404 experiences built from scratch after the official sprint kickoff. Each has its own directory, local server, README, and 404 routing behavior.

## Submission pick: Pip's Lost & Found Office

**Live demo:** [pip-lost-found-office.localfrost16.chatgpt.site](https://pip-lost-found-office.localfrost16.chatgpt.site/)

Pip is the recommended entry: its lost-object metaphor turns the missing URL into a small story, while search, real shelves, the note drawer, and a clear home link help visitors recover their task. The second build is a complete alternate direction if the team prefers the Old Computer world.

- `pip-office/` — Cute world. Pip turns a broken address into a small lost object, offers real mini-site destinations, remembers repeat visits, and keeps a private note drawer.
- `url-seed/` — Old Computer world. The path grows a deterministic plant specimen, with a watering interaction, return-visit evolution, and hidden find. [Live demo](https://url-is-a-seed.localfrost16.chatgpt.site/)

**Public source repository:** [github.com/karanrejuuu/hack404-final-entries](https://github.com/karanrejuuu/hack404-final-entries)

See each entry README for run instructions and deployment notes. Both experiences are silent at rest and require no remote services or third-party assets.

## AI disclosure

AI assistance was used for research, ideation, copywriting, implementation, and review. All final source and visual design in these two entry folders were created during the Hack404 build window with AI assistance.

## Research notes

The official brief requires a chosen world, a real 404 for shallow and nested paths, a safe hidden interaction, a working escape route, silent-at-rest behavior, reduced-motion support, and honest AI and asset disclosure: [Hack404 official problem statement](https://hax.baby/hack404/problem).

Reddit discussions informed the interaction choices. People describe 404s as frustrating when the page gives no route back or useful search, while they respond well to distinctive content when the core task stays clear ([r/webdev discussion](https://www.reddit.com/r/webdev/comments/kbtlf4/should_we_care_about_the_uiux_of_our_404_pages/)). Another discussion warns that elaborate error pages can feel chaotic or insulting when someone only wants to recover their task ([r/ClaudeDesign discussion](https://www.reddit.com/r/ClaudeDesign/comments/1xl5u28/i_made_404_pages_that_dont_suck/)). That led to visible home links, real destination pages in Pip’s mini-site, and short opt-in interactions in both builds.
