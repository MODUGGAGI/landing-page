# Clone Fidelity Review — Visual QA Pass A

**Recommendation:** REQUEST_CHANGES  
**Scope:** read-only inspection of the two supplied PNG captures only. No source tree, diff, reference screenshot, runtime, DOM, or interaction evidence was supplied or inspected.

## Evidence inspected

- `.qa-evidence/intensity-1280-final.png` — valid RGB PNG, 1280×1000.
- `.qa-evidence/intensity-390-card-final.png` — valid RGB PNG, 358×648 component crop.
- The intended Korean copy supplied in the review brief.

## Findings

### CRITICAL

None visible from the supplied screenshots.

### HIGH

- [evidence] **Design-system and functional integrity cannot be verified from static raster captures.** There is no source/diff or live DOM/runtime evidence to establish that the card is rendered from reused primitives and tokens, rather than a screenshot/background image; nor can map states, pins, responsive reflow, or interactions be verified. This is a blocker for a Pass A approval. Provide the changed-file list and full diff, token/primitive definitions, and a live-browser/DOM inspection at the evidenced viewports.

### MEDIUM

- [product] **The mobile legend covers the bottom of the largest intensity pin.** In `intensity-390-card-final.png`, the large lower-right pin ends behind the opaque legend panel, weakening the otherwise clear small-to-large intensity comparison. Reserve a non-overlapping map area for the pin or reposition the legend.
- [product] **Mobile legend secondary labels are too small for comfortable reading.** In `intensity-390-card-final.png`, the second line of each label is visibly much smaller and low-emphasis compared with the first line. The exact intended wording is present, but this diminishes accessibility and the conversational explanation of the pin scale.

### LOW

- [evidence] **The desktop capture starts mid-composition.** `intensity-1280-final.png` shows the lower halves of two phone mockups cropped by the top edge. This may be an intentional scroll position, but without a whole-page target or viewport/scroll metadata it cannot prove that the hero/section transition is clean.

## What is good

- The exact eyebrow and headline are present and visually dominant; the Korean headline wraps naturally with no orphaned particle or clipped glyph.
- All three requested label pairs are present in both views and retain a consistent small / medium / large pin mapping.
- The cream field, warm orange accents, dark card, soft shadows, and restrained linework create a warm, reflective mood that supports the copy without becoming saccharine.
- Desktop composition has a strong text-to-map split and the orange pin size progression is immediately understandable.
- The mobile crop preserves the information order: eyebrow, headline, explanation, then map; the map and pins remain legible without horizontal overflow.

## Blocking

1. Supply source/diff and live DOM/runtime evidence sufficient to verify a token-driven reusable component tree and functional responsive behavior.
2. Resolve the mobile legend / largest-pin overlap before treating the intensity scale as visually clear.
