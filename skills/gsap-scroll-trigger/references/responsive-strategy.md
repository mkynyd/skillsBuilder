# Responsive Strategy

Use this file when deciding how a GSAP + ScrollTrigger experience should adapt across devices without losing its core feel.

## Breakpoint Model

- Mobile: `<768px`
- Tablet: `768px-1023px`
- Desktop: `>=1024px`

If the host project already has breakpoint tokens, keep the behavior model below and remap the exact widths.

## Capability Checks

Check capability alongside width. Width alone is not enough.

- `prefers-reduced-motion: reduce`
- `pointer: coarse`
- `hover: none`

Treat coarse pointer or no-hover devices as lower-complexity targets even if the screen width is large.

## Same-Feel Rule

Keep these consistent across variants:

- content order
- emphasis and hierarchy
- reveal rhythm
- section-to-section narrative

Reduce these on smaller devices:

- travel distance
- number of independently moving layers
- pin duration
- number of simultaneous animated elements
- scrub intensity

Do not create a completely different motion language on mobile unless the user explicitly asks for it.

## Standard Adaptation Rules

### Desktop

Use for:

- pinned sections
- scrubbed timelines
- multi-layer parallax
- longer scroll distances
- horizontal scroll sequences

Default guidance:

- allow deeper movement ranges
- allow longer pinned storytelling
- use parallax to create depth, not chaos
- keep text layers stable enough to read while media moves

### Tablet

Use as a reduced desktop, not a stretched phone.

Default guidance:

- shorten pin duration
- reduce parallax depth
- reduce simultaneous timelines
- keep section heights tighter
- prefer vertical sequencing over wide horizontal movement

### Mobile

Default guidance:

- prefer reveal, slide, fade, and light stagger
- keep distances short
- avoid heavy pinning by default
- avoid horizontal scroll sections unless explicitly required
- collapse multi-layer parallax into one moving layer or remove it
- prioritize text readability and predictable finger scrolling

## Reduced Motion Policy

When `prefers-reduced-motion: reduce` is active:

- disable scrubbed and scroll-linked movement
- show final readable states immediately or with minimal non-linked fades
- keep sticky and pinned sections optional and rare
- avoid hidden content that requires animation to become visible

## Recommended `gsap.matchMedia()` Layout

```js
const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: reduce)", () => {
  gsap.set("[data-animate]", { opacity: 1, clearProps: "transform" });
});

mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
  // desktop behavior
});

mm.add("(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
  // tablet behavior
});

mm.add("((max-width: 767px) or (pointer: coarse) or (hover: none)) and (prefers-reduced-motion: no-preference)", () => {
  // mobile / touch fallback
});
```

## Common Failure Modes

- Using desktop pinning unchanged on short mobile viewports
- Letting parallax move text and media at the same time until both are hard to read
- Using UA sniffing instead of layout and capability detection
- Hiding content in initial states without a reduced-motion escape path
- Forgetting `ScrollTrigger.refresh()` after media or layout changes
