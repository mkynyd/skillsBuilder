# Pattern Library

Use these recipes as starting points. Keep snippets minimal and adapt selectors to the host project.

## Fade / Slide Reveal

When to use: General section entrances, card reveals, hero copy.

Desktop behavior: Fade from `y: 40-72` with a moderate duration.

Mobile fallback: Reduce travel to `y: 20-32` and keep starts later so content is not hidden for too long.

Common failure modes: Large travel distances, triggers that fire before the section reaches the viewport, hidden content under reduced motion.

```js
gsap.utils.toArray("[data-reveal]").forEach((el) => {
  gsap.fromTo(el,
    { autoAlpha: 0, y: 48 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 82%",
        once: true
      }
    }
  );
});
```

## Stagger Reveal

When to use: Feature grids, logo rows, lists, stat blocks.

Desktop behavior: Moderate stagger and slightly larger travel.

Mobile fallback: Shorter travel, tighter stagger, smaller batches when the list is long.

Common failure modes: Staggering dozens of nodes at once, animating children before the container is in view.

```js
document.querySelectorAll("[data-stagger]").forEach((group) => {
  const items = group.querySelectorAll("[data-stagger-item]");
  gsap.from(items, {
    autoAlpha: 0,
    y: 32,
    duration: 0.65,
    stagger: 0.08,
    ease: "power2.out",
    scrollTrigger: {
      trigger: group,
      start: "top 80%",
      once: true
    }
  });
});
```

## Pinned Narrative Section

When to use: Product walkthroughs, chapter-style storytelling, before/after comparisons.

Desktop behavior: Pin the media or stage while copy advances.

Mobile fallback: Remove pinning and convert chapters into stacked reveals.

Common failure modes: Pinning longer than the content justifies, pinning on short screens, overlapping fixed headers.

```js
gsap.to(".story-stage", {
  scrollTrigger: {
    trigger: ".story",
    start: "top top",
    end: "+=120%",
    pin: ".story-stage",
    scrub: true
  },
  scale: 1.06,
  yPercent: -8
});
```

## Image / Text Parallax

When to use: Editorial sections, hero images, layered product imagery.

Desktop behavior: Move background or media layers more than text, but keep text mostly stable.

Mobile fallback: Keep one moving layer only, or replace with a simple reveal.

Common failure modes: Moving copy and media equally, causing legibility loss or motion fatigue.

```js
gsap.to("[data-parallax-media]", {
  yPercent: -18,
  ease: "none",
  scrollTrigger: {
    trigger: "[data-parallax]",
    start: "top bottom",
    end: "bottom top",
    scrub: true
  }
});
```

## Scrubbed Progress Section

When to use: Timelines, process sections, graphic build-ups.

Desktop behavior: Tie one or two transforms to scroll progress.

Mobile fallback: Use non-scrub reveals or a much shorter scrub range.

Common failure modes: Scrubbing too many elements, tying text opacity directly to finger movement.

```js
gsap.fromTo(".progress-fill",
  { scaleX: 0, transformOrigin: "left center" },
  {
    scaleX: 1,
    ease: "none",
    scrollTrigger: {
      trigger: ".progress-section",
      start: "top center",
      end: "bottom center",
      scrub: true
    }
  }
);
```

## Horizontal Scroll Section

When to use: Wide galleries or step-based feature carousels where horizontal motion is essential.

Desktop behavior: Pin the section and translate panels horizontally.

Mobile fallback: Disable pinning and stack panels vertically.

Common failure modes: Shipping desktop horizontal scroll unchanged to phones, not reserving enough scroll distance, measuring widths before media loads.

```js
const panels = gsap.utils.toArray(".h-panel");

gsap.to(panels, {
  xPercent: -100 * (panels.length - 1),
  ease: "none",
  scrollTrigger: {
    trigger: ".h-scroll",
    pin: true,
    scrub: 1,
    end: () => "+=" + document.querySelector(".h-track").offsetWidth
  }
});
```

## Section Enter / Exit Transition

When to use: Large chapter changes or dramatic full-screen sections.

Desktop behavior: Coordinate the outgoing and incoming sections with opacity and light translation.

Mobile fallback: Use shorter fades and remove opposing directional motion.

Common failure modes: Overlapping too many sections, using full-screen transitions that hide reading context.

```js
gsap.fromTo(".chapter",
  { autoAlpha: 0, y: 64 },
  {
    autoAlpha: 1,
    y: 0,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".chapter",
      start: "top 75%",
      toggleActions: "play none none reverse"
    }
  }
);
```
