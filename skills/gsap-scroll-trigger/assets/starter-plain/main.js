gsap.registerPlugin(ScrollTrigger);

window.addEventListener("DOMContentLoaded", () => {
  const mm = gsap.matchMedia();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = gsap.utils.toArray("[data-reveal]");

  if (reduceMotion) {
    gsap.set("[data-reveal], [data-stagger-item]", {
      autoAlpha: 1,
      clearProps: "transform"
    });
    return;
  }

  const revealItems = (distance) => {
    reveals.forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: distance },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true
          }
        }
      );
    });
  };

  const staggerGroups = (distance, stagger) => {
    document.querySelectorAll("[data-stagger]").forEach((group) => {
      const items = group.querySelectorAll("[data-stagger-item]");
      if (!items.length) return;

      gsap.from(items, {
        autoAlpha: 0,
        y: distance,
        duration: 0.7,
        stagger,
        ease: "power2.out",
        scrollTrigger: {
          trigger: group,
          start: "top 80%",
          once: true
        }
      });
    });
  };

  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    revealItems(56);
    staggerGroups(36, 0.1);

    gsap.to("[data-parallax-media]", {
      yPercent: -14,
      ease: "none",
      scrollTrigger: {
        trigger: "[data-parallax]",
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.to(".story-stage__panel", {
      yPercent: -6,
      scale: 1.02,
      ease: "none",
      scrollTrigger: {
        trigger: ".story",
        start: "top top",
        end: "bottom bottom",
        pin: ".story-stage",
        scrub: true,
        invalidateOnRefresh: true
      }
    });
  });

  mm.add("(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
    revealItems(40);
    staggerGroups(24, 0.08);

    gsap.to("[data-parallax-media]", {
      yPercent: -8,
      ease: "none",
      scrollTrigger: {
        trigger: "[data-parallax]",
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
  });

  mm.add("((max-width: 767px) or (pointer: coarse) or (hover: none)) and (prefers-reduced-motion: no-preference)", () => {
    revealItems(24);
    staggerGroups(18, 0.05);
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
});
