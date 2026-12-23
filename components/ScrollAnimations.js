"use client";

import { useEffect } from "react";

/* ========================================
   ANIMATION EFFECTS
======================================== */

const effects = {
  /* Fade and slide from bottom */

  rise: [
    {
      opacity: 0.15,
      transform: "translateY(42px)",
    },
    {
      opacity: 1,
      transform: "none",
    },
  ],

  /* Slide from left */

  fromLeft: [
    {
      opacity: 0.15,
      transform: "translateX(-32px)",
    },
    {
      opacity: 1,
      transform: "none",
    },
  ],

  /* Slide from right */

  fromRight: [
    {
      opacity: 0.15,
      transform: "translateX(32px)",
    },
    {
      opacity: 1,
      transform: "none",
    },
  ],

  /* Card reveal with soft bounce */

  card: [
    {
      opacity: 0.15,
      transform: "translateY(36px) scale(0.92)",
    },
    {
      opacity: 1,
      transform: "translateY(-4px) scale(1.015)",
      offset: 0.8,
    },
    {
      opacity: 1,
      transform: "none",
    },
  ],

  /* Hero image cinematic zoom */

  heroImage: [
    {
      transform: "scale(1.13)",
    },
    {
      transform: "scale(1)",
    },
  ],

  /* Image curtain reveal */

  wipe: [
    {
      opacity: 0.35,
      clipPath: "inset(0 100% 0 0)",
    },
    {
      opacity: 1,
      clipPath: "inset(0 0 0 0)",
    },
  ],

  /* Zoom and pop effect */

  pop: [
    {
      opacity: 0.25,
      transform: "scale(0.78)",
    },
    {
      opacity: 1,
      transform: "scale(1.045)",
      offset: 0.72,
    },
    {
      opacity: 1,
      transform: "none",
    },
  ],
};

/* ========================================
   SECTION-WISE ANIMATION SETTINGS
======================================== */

const groups = [
  /* Introduction sections */

  ["#what-title, #who-title", "rise", 100],
  [".definition-card", "fromLeft", 0],
  [".who-card", "fromRight", 0],

  /* How Dropshipping Works */

  ["#works-title", "rise", 0],
  [".step-grid .step", "card", 140],

  /* Why Choose Outpickz */

  [".why-showcase-heading", "rise", 0],
  [".why-showcase-photo", "wipe", 0],
  [".why-showcase-list-left .why-showcase-item", "fromLeft", 110],
  [".why-showcase-list-right .why-showcase-item", "fromRight", 110],

  /* How Do You Earn */

  [".earn-copy", "fromLeft", 0],
  [".formula > div:not(.profit)", "fromRight", 140],
  [".formula .profit", "pop", 0],

  /* What Outpickz Handles */

  ["#services-title", "rise", 0],
  [".service-bento-item", "card", 140],

  /* Final CTA */

  [".final-cta h2", "rise", 0],
  [".final-cta .button", "pop", 0],
];

/* ========================================
   MAIN ANIMATION COMPONENT
======================================== */

export default function ScrollAnimations() {
  useEffect(() => {
    const main = document.getElementById("main-content");

    if (
      !main ||
      !("IntersectionObserver" in window) ||
      typeof Element.prototype.animate !== "function"
    ) {
      return;
    }

    /* Accessibility */

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (motion.matches) return;

    /* Mobile detection */

    const mobile = window.matchMedia("(max-width: 600px)").matches;

    const running = new Set();
    const targets = new Map();

    /* ========================================
       PLAY ANIMATION
    ======================================== */

    function play(element, effect, delay = 0, duration = 850) {
      if (motion.matches) return;

      // Avoid horizontal movement on mobile

      if (mobile && (effect === "fromLeft" || effect === "fromRight")) {
        effect = "rise";
      }

      const animation = element.animate(effects[effect], {
        duration,
        delay,

        easing: "cubic-bezier(0.22, 1, 0.36, 1)",

        fill: "backwards",
      });

      running.add(animation);

      const remove = () => running.delete(animation);

      animation.onfinish = remove;
      animation.oncancel = remove;
    }

    /* ========================================
       HERO ANIMATION ON PAGE LOAD
    ======================================== */

    main
      .querySelectorAll(
        ".hero-copy > h1, " + ".hero-copy > p, " + ".hero-copy > .button",
      )
      .forEach((element, index) => {
        play(element, "rise", index * 130, 850);
      });

    /* Hero image zoom animation */

    const heroImage = main.querySelector(".hero-media .hero-image");

    if (heroImage) {
      play(heroImage, "heroImage", 0, 1350);
    }

    /* ========================================
       REGISTER SCROLL ANIMATION ELEMENTS
    ======================================== */

    groups.forEach(([selector, effect, stagger]) => {
      main.querySelectorAll(selector).forEach((element, index) => {
        targets.set(element, {
          effect,

          delay: mobile ? 0 : Math.min(index * stagger, 560),
        });
      });
    });

    /* ========================================
       INTERSECTION OBSERVER
    ======================================== */

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;

          // Play each animation only once

          observer.unobserve(target);

          const settings = targets.get(target);

          if (!settings) return;

          play(
            target,
            settings.effect,
            settings.delay,

            settings.effect === "wipe" ? 1100 : 850,
          );
        });
      },
      {
        threshold: 0.06,
      },
    );

    targets.forEach((_, element) => {
      observer.observe(element);
    });

    /* ========================================
       STOP ANIMATIONS AND CLEANUP
    ======================================== */

    const stop = () => {
      observer.disconnect();

      running.forEach((animation) => {
        animation.cancel();
      });

      running.clear();
    };

    const onMotionChange = (event) => {
      if (event.matches) {
        stop();
      }
    };

    motion.addEventListener("change", onMotionChange);

    return () => {
      stop();

      motion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return null;
}
