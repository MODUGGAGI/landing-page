# 내가 제일 힘들어 Landing Design System

## 0. Research Log

- Embedded references: Apple cinematic chaptering + `gpt-tasteskill` scroll storytelling. Apple was selected because the user explicitly requested its product-page pacing; the taste layer supplies the expressive motion discipline.
- Interaction reference: `emilkowalski/skills` (`emil-design-eng`). Applied the repository's guidance on strong ease-out curves, immediate press feedback, transform-only micro-motion, and popovers that originate from their trigger.
- Product source: `내가-제일-힘들어-MVP-기획서-기능명세서.md` and the completed deep-interview specification.
- Lazyweb: skipped because the user supplied a named reference and requested focused solo implementation without extra research loops.
- Imagen drafts: skipped because the memorable object is a product-specific breath-to-pin transformation that can be rendered with CSS materials and live motion.
- QA showcase: deferred by explicit user request; the user will perform visual QA.

## 1. Atmosphere & Identity

A private exhale becoming public reassurance. The landing page alternates between near-black cinematic scenes and warm paper-like chapters. Its signature moment is a dimensional orange breath that tightens into a speech-bubble map pin, then multiplies into a district-level field of sighs. Apple contributes restraint, pacing, and large editorial type; the product contributes warm orange, human irregularity, sound waves, and anonymous collective presence.

## 2. Color

| Role | Token | Value | Usage |
|---|---|---:|---|
| Night | `--night` | `#080706` | Cinematic canvas |
| Night raised | `--night-raised` | `#171310` | Dark elevated surfaces |
| Paper | `--paper` | `#fffaf6` | Main light chapter |
| Paper muted | `--paper-muted` | `#f3ede7` | Secondary light surface |
| Ink | `--ink` | `#171310` | Primary text on light |
| Ink soft | `--ink-soft` | `#655c55` | Secondary text on light |
| White | `--white` | `#fffefd` | Text on dark |
| White muted | `--white-muted` | `#bdb5af` | Secondary text on dark |
| Orange pale | `--orange-pale` | `#fff0e8` | Soft brand field |
| Orange soft | `--orange-soft` | `#ffb08e` | Light ramps and glow |
| Orange core | `--orange` | `#ff6d2e` | Brand, CTA, sigh material |
| Orange deep | `--orange-deep` | `#d64a0c` | Pressed action and depth |
| Orange shadow | `--orange-shadow` | `#7d2605` | Dimensional material shadow |
| Line light | `--line-light` | `#ded5ce` | Dividers on light |
| Line dark | `--line-dark` | `#352d28` | Dividers on dark |

Orange is both the product material and the main interaction color. It may be decorative only when it literally represents a sigh, pin, pulse, or collective quantity.

## 3. Typography

| Level | Size | Weight | Line height | Tracking | Usage |
|---|---|---:|---:|---:|---|
| Display | `clamp(4rem, 9vw, 9rem)` | 650 | 0.92 | `-0.065em` | Opening statement |
| Hero | `clamp(3rem, 6vw, 6.5rem)` | 650 | 0.96 | `-0.055em` | Cinematic chapters |
| H1 | `clamp(2.5rem, 5vw, 5rem)` | 620 | 1.02 | `-0.045em` | Major sections |
| H2 | `clamp(2rem, 3vw, 3.4rem)` | 620 | 1.08 | `-0.035em` | Section title |
| H3 | `1.5rem` | 620 | 1.2 | `-0.02em` | Card title |
| Lead | `clamp(1.15rem, 1.6vw, 1.5rem)` | 440 | 1.55 | `-0.015em` | Introductory copy |
| Body | `1rem` | 430 | 1.7 | `-0.01em` | Default text |
| Label | `0.78rem` | 620 | 1.3 | `0.08em` | Compact controls |

Font stack: `Geist`, `Apple SD Gothic Neo`, `Noto Sans KR`, system sans-serif. Display and body use one family; hierarchy comes from scale, density, and contrast.

Compact device-screen scale: app title `1.2rem`, compact section label `0.78rem`, ranking row `0.68rem`, and metadata/navigation `0.56rem`. This scale is limited to the 330–360px phone mockups where desktop typography would not represent a real app viewport.

## 4. Spacing & Layout

Base unit: 4px.

| Token | Value |
|---|---:|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-6` | 24px |
| `--space-8` | 32px |
| `--space-12` | 48px |
| `--space-16` | 64px |
| `--space-24` | 96px |
| `--space-32` | 128px |

- Maximum editorial width: 1440px.
- Readable copy width: 720px.
- Desktop grid: 12 columns with 24px gutters.
- Main breakpoint behavior: 1024px cinematic desktop, 768px tablet, 640px mobile.
- Sections use deliberately asymmetric whitespace: compressed around interactions and very broad between chapters.

## 5. Components

### Audience Gate
- Structure: full viewport introduction, product title, two large choice buttons.
- States: default, hover lift, active compression, keyboard focus.
- Accessibility: semantic buttons, visible focus, descriptive supporting copy.
- Motion: gate exits through opacity and vertical transform.

### Opening Hero
- Structure: kicker, two-line statement, supporting copy, and scroll cue form one centered editorial group below the sticky header.
- Responsive rule: the group remains visible within the first viewport; extra height surrounds the group instead of stretching space between its children.
- Accessibility: heading order remains semantic and the scroll cue remains a descriptive anchor.

### Mode Switcher
- Structure: two-option segmented control in sticky header.
- States: selected, unselected hover, focus.
- Accessibility: buttons expose `aria-pressed`.
- Motion: selected surface moves with transform only.

### CTA
- Variants: orange primary, inverse outline, disabled placeholder.
- States: hover, active, focus-visible, disabled.
- Accessibility: minimum 44px target and clear disabled semantics.

### Mobile Device Stage
- Structure: device shell, status bar, application header, screen scene, home indicator.
- Variants: neighborhood detail map, regional bubble overview map, and an in-app rankings tab.
- Map artwork: user-supplied raster screenshots are bundled with the landing page. The metropolitan screenshot is cropped around Seoul for the regional overview, while the Hongdae screenshot is cropped around Hongik University Station for the neighborhood detail view.
- Image treatment: both maps fill the phone viewport with `object-fit: cover`; per-variant focal positions preserve useful labels. The regional map keeps enough natural brightness to read as a real map, with only a light warm veil behind orange bubbles and copy.
- Zoom semantics: regional quantity bubbles appear only in the overview; the detail map shows individual sigh pins without aggregate bubbles.
- Detail density: each neighborhood preview shows at least twelve individual sigh pins across the visible map so the service reads as active rather than empty.
- Pin interaction: detail cards stay hidden until a pin is selected. The selected pin opens one compact, pin-anchored popover containing an anonymous handle, relative time, short comment, district, listen control, and empathy count. Selecting the same pin again closes it. Listen and empathy expose visible pressed states; all colors and depth come from the existing night, paper, and orange tokens.
- Accessibility: interactive pins and card actions are semantic buttons with visible focus and pressed state. Non-interactive pins remain decorative.
- Motion: pinned stage transforms individual scene layers with scroll progress.

### Rankings Phone Tab
- Structure: one centered device shell shows the app's ranking destination. A category tab switches between regional sigh counts and weekly empathy rankings, while the bottom app navigation keeps the Rankings destination visibly selected.
- Responsive rule: the device remains the primary object at every breakpoint and scales within the viewport without turning the ranking content back into a desktop board.
- Visual rule: reuse the existing phone shell, paper screen, night text, and orange interaction tokens so the ranking view reads as part of the same app shown above.
- Accessibility: category tabs expose `tablist`, `tab`, `tabpanel`, `aria-selected`, and keyboard-focus semantics. Rankings remain ordered lists with visible text values; meters and play symbols are supplementary.

### Sigh Glyph
- Structure: a speech-bubble pin containing a filled, curling wind symbol supplied as the product's canonical sigh mark.
- Variants: wordmark, map pin, cinematic hero pin, collective pin.
- Recognition rule: preserve the canonical `20 × 20` viewBox and filled path at every supported size; never reduce the mark to a horizontal stroke.
- Accessibility: decorative instances are hidden from assistive technology; nearby text carries the product meaning.

### Interaction polish
- Segmented controls use a shared moving active surface rather than independently animating unrelated colors.
- Pressable controls compress to `scale(0.97)` for 140ms; hover is reserved for elements that can actually be interacted with.
- Pin detail cards use a trigger-aware transform origin so the card reads as an expansion from the selected sigh pin.

### Feature Rail
- Structure: gapless 12-column editorial grid with cards spanning 7+5 or 4+4+4.
- States: static informational surface; linked items receive explicit hover/focus only.
- Motion: section entry opacity and transform, no decorative hover on non-interactive cards.

### Sigh Intensity Demo
- Structure: warm editorial callout pairing a short explanation with a dark, map-like field of three differently sized pins.
- Meaning: pin size communicates relative sigh intensity; the legend keeps the visual metaphor understandable without relying on color alone.
- Accessibility: the map field is labelled, decorative route lines are hidden, and each legend item has visible Korean text.
- Motion: static visual; no fake interaction or product logic is included.

## 6. Motion & Interaction

| Type | Duration | Easing | Usage |
|---|---:|---|---|
| Micro | 140ms | `ease-out` | Button press, switch |
| Standard | 280ms | `ease-in-out` | Mode content transition |
| Emphasis | 650ms | `cubic-bezier(.16,1,.3,1)` | Gate and hero entry |
| Scroll | progress-linked | linear | Breath-to-pin, phone scene, district aggregation |

- GSAP ScrollTrigger owns the first pinned cinematic scene.
- The breath, canonical sigh pin, and phone enter sequentially; no intermediate object remains visible once the phone settles.
- Decorative sigh pins never float outside the phone. Individual pins belong inside the map screen only.
- Only transform, opacity, and filter are animated.
- Reduced-motion users receive the final readable state without pinning or scrubbed movement.
- Viewports at or below 768px show the completed phone state and omit the transformation objects to prevent overlap.
- The page returns to normal document scrolling after the first cinematic sequence.

## 7. Depth & Surface

Strategy: mixed tonal stepping and material lighting.

- UI chrome uses tonal contrast and thin lines, not heavy shadows.
- The breath/pin object uses three-layer radial light, inner highlight, soft orange shadow, and restrained blur to read as a warm material.
- Device shells use a dark outer rim, warm inner edge, and one broad ambient shadow.
- Light chapters use paper tones; dark chapters use black and raised brown-black surfaces.

## 8. Accessibility Constraints & Accepted Debt

### Constraints

- Target WCAG 2.2 AA contrast.
- Every interactive element is keyboard reachable and has visible focus.
- `prefers-reduced-motion` disables pinned scrub motion and leaves information visible.
- Audience selection and mode switching do not rely on color alone.
- Mobile layouts retain 44px minimum interaction targets and avoid primary horizontal overflow.

### Accepted Debt

| Item | Location | Why accepted | Exit |
|---|---|---|---|
| Team CTA has no destination | Team ending section | User explicitly requested a later-edit placeholder | Add link/form when recruitment channel is chosen |
| Prototype depends on external CDNs and tiles | Bundled prototype HTML | Existing prototype behavior must remain unchanged | Replace external dependencies in a future prototype hardening task |
| Supplied map screenshots are prototype-only assets | Mobile device mockups | They communicate realistic zoom levels quickly, but their map-provider usage rights have not been audited | Replace with licensed map tiles or approved exported assets before public distribution |
| Automated visual QA deferred | Landing page | User will perform QA personally | Address findings supplied by the user |
