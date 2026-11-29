# Design research and direction

## The task underneath the brief

A visitor tried to reach a specific address and failed. The page should identify the failure, preserve the address they came from, and offer an obvious way back or toward something useful. Reddit conversations repeatedly call out silent home redirects as confusing, and ask for a visible error, relevant alternatives, search, and a home route. That is the minimum trust contract for each concept; the visual idea earns the extra time only after that contract is visible.

## References studied

- [Resn](https://resn.co.nz/) treats interaction as part of a site's character. Its playful, offbeat experiments make exploration feel authored rather than like an off-the-shelf component. Here the useful action itself carries the concept.
- [DIA Studio](https://www.dia.studio/) organizes work around identity, tools, type, experiential work, campaigns, film, education, and studio. The useful lesson is that typography can behave like a system and a material, not just a heading style.
- [Studio Dumbar](https://studiodumbar.com/about) describes creative coding and motion as part of its design practice. Its work on [INTO](https://studiodumbar.com/work/into) ties a motion system to the transition the experience should create. Here the URL changes the visual output, and the motion is short, optional, and reduced-motion aware.
- [Locomotive's work index](https://locomotive.ca/en/work) pairs expressive art direction with filters and real project destinations. Its [ADCC roulette project](https://locomotive.ca/en/work) is an example of play used to discover a relevant item. Here play routes to actual links instead of sitting beside the task.
- [Reddit's r/webdev discussion](https://www.reddit.com/r/webdev/comments/kbtlf4/should_we_care_about_the_uiux_of_our_404_pages/) and [r/UI_Design discussion](https://www.reddit.com/r/UI_Design/comments/1p1wrjm/is_a_dedicated_404_page_a_musthave_or_is/) both emphasize knowing what failed and staying in control. The second discussion also flags the status-code trap: a convincing page that returns 200 is still a broken 404 implementation.

These references are principles, not templates. No third-party assets, logos, copy, or layouts are reused.

## Three authored directions

### Detour Atlas · Old Computer

**Idea:** Make the site's information architecture a transit map. The missing URL is visibly a closed stop; the live routes are stations visitors can actually follow. This is the recovery-first route for a site with several meaningful destinations.

**Look:** A phosphor-green routing terminal, CRT scan lines, monospace status readouts, and a custom plotted map. The plotted path changes with the requested URL. Activating the redacted stop reveals Dispatch 00, a note that routes to Home.

### Address Press · Cute

**Idea:** Print the broken address as a one-off visitor-made poster. The souvenir is optional and sits beside useful navigation, so the page gives the mistake a form without making the visitor earn a way home.

**Look:** A joyful print shop in lapis, bright vermilion and sulfur, oversized compact typography, and a path-specific SVG composition. The visitor can save the exact SVG they see. Activating the 404 print number reveals the tiny ink imp's mark.

### Dead Air · Haunted

**Idea:** Treat the missing page as a broadcast on an empty frequency. A silent signal trace visualizes the URL; a keyboard-operable tuner selects a real destination and connects there.

**Look:** Blackout cabinet, bone station lettering, recording red, and phosphor green from the brief's haunted palette. A custom waveform and oversized tuning scale make a radio grammar without imitating a hardware panel. There is no autoplay audio. Tuning to About and returning to Home reveals the night operator's last broadcast.

## Material and audience

The material is the visitor's requested path and the site's real destinations. There are no supplied photographs, logos, analytics, or product facts, so the visuals are code-generated from the path and no factual claims are invented. The audience is anyone who followed or typed a dead URL, including someone who wants to leave immediately. The action is either recover a relevant page or return home. Tone varies by concept: civic, collectible, and atmospheric.
