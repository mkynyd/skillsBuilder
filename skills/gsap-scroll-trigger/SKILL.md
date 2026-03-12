---
name: gsap-scroll-trigger
description: Build responsive scroll-triggered web animation systems with GSAP and ScrollTrigger. Use when requests mention GSAP, ScrollTrigger, scroll-trigger animation, scroll-driven websites, parallax, pinned sections, scrubbed timelines, responsive motion, or adapting animation between mobile and desktop. Also use for Chinese requests such as 滚动动画, 视差, 固定滚动, 滚动触发, 手机/电脑动效适配, or when the goal is to keep the same motion intent across phones, tablets, and desktops.
---

# GSAP ScrollTrigger

Build production-safe scroll animation that preserves the same narrative intent across devices while simplifying mechanics on smaller or low-capability screens. Default to native web projects (`HTML/CSS/JS`) unless the surrounding project clearly uses a framework.

## Workflow

1. Audit the page structure before animating.
2. Map sections, sticky areas, media blocks, and likely failure points.
3. Choose one animation role per section: reveal, stagger, parallax, pin, scrub, or transition.
4. Implement desktop/tablet/mobile variants with `gsap.matchMedia()`.
5. Verify reduced-motion, coarse-pointer, and narrow-screen fallbacks before adding flourish.
6. Refresh `ScrollTrigger` after layout-affecting changes such as image loads, font swaps, tab changes, accordion expansion, or injected content.

## Core Rules

- Prefer `gsap.matchMedia()` and CSS/media capability queries over user-agent sniffing.
- Use `transform` and `opacity` as the default animated properties. Avoid layout-driving properties unless the design explicitly depends on them.
- Keep the same sequence, emphasis, and pacing across devices. Reduce travel distance, layer count, and simultaneous effects on smaller screens instead of inventing a different story.
- Treat desktop-only patterns carefully. Pinning, deep parallax, and horizontal scroll sections are opt-in on small screens and coarse-pointer devices.
- Respect `prefers-reduced-motion`. If reduced motion is enabled, keep content readable and fully visible without scroll-linked movement.
- Use scrub sparingly. A single scrubbed section often lands better than a page full of tied-to-scroll motion.
- Prefer section-scoped triggers over global page timelines so layouts remain maintainable and easier to debug.

## Responsive Strategy

- Read [references/responsive-strategy.md](references/responsive-strategy.md) before choosing breakpoints, capability checks, or fallback behavior.
- Use its breakpoint model and same-feel rule unless the project already has stronger responsive constraints.
- If the design system already defines breakpoints, preserve the skill's capability-based fallbacks and remap the width thresholds to the project tokens.

## Motion Recipes

- Read [references/pattern-library.md](references/pattern-library.md) when you need a starting recipe or a mobile fallback for a specific pattern.
- Start from the smallest recipe that delivers the intended feel, then layer extras only if the page still reads clearly.
- Reuse the starter template in [assets/starter-plain](assets/starter-plain) for plain web projects that need a clean baseline.

## Implementation Defaults

Use this setup shape unless the host project already provides an equivalent wrapper:

```js
gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion) {
  gsap.set("[data-animate]", { clearProps: "all", opacity: 1, y: 0, x: 0 });
} else {
  mm.add("(min-width: 1024px)", () => {
    // desktop-only pinning, deeper parallax, longer scrub distances
  });

  mm.add("(min-width: 768px) and (max-width: 1023px)", () => {
    // tablet: lighter motion, shorter distances
  });

  mm.add("(max-width: 767px), (pointer: coarse), (hover: none)", () => {
    // phone/touch fallback: reveal/stagger, minimal pinning
  });
}
```

## Debug Checklist

- Confirm all animated elements are visible with JavaScript disabled or reduced motion enabled.
- Confirm trigger start/end values still make sense after responsive layout changes.
- Confirm pinned sections do not trap content below the fold on short mobile viewports.
- Confirm large media has intrinsic size or reserved space so `ScrollTrigger.refresh()` is not constantly correcting layout drift.
- Confirm the page remains readable without hover and without precise pointer input.
