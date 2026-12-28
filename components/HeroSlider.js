"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Icon from "./Icons";
import { siteConfig } from "./site-config";

const SLIDE_DELAY = 4500;

/* ========================================
   HERO SLIDER CONTENT
======================================== */

const slides = [
  {
    title: (
      <>
        Start <span>Dropshipping</span> with Outpickz
      </>
    ),
    description:
      "Sell products online without holding inventory. We handle fulfillment while you focus on growing your business.",
    image: "/images/hero.webp",
    alt: "Minimalist display of modern lifestyle and tech accessories",
  },
  {
    title: (
      <>
        Focus on Selling. <span>We Handle</span> Fulfillment.
      </>
    ),
    description:
      "From product sourcing and quality checks to packaging and delivery, Outpickz handles your logistics.",
    image: "/images/hero-slide-2.webp",
    alt: "Minimalist desk setup with modern lifestyle and office accessories",
  },
  {
    title: (
      <>
        Build Your <span>Online Business</span> with Confidence.
      </>
    ),
    description:
      "Whether you are a student, freelancer or aspiring entrepreneur, start selling products with Outpickz.",
    image: "/images/hero-slide-3.webp",
    alt: "Minimalist e-commerce workspace with lifestyle products and laptop",
  },
];

/* ========================================
   AUTOMATIC HERO SLIDER
======================================== */

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);

  const sliderRef = useRef(null);
  const touchRef = useRef(null);

  /* ========================================
     NEXT AND PREVIOUS SLIDES
  ======================================== */

  const next = () => setActive((i) => (i + 1) % slides.length);

  const previous = () =>
    setActive((i) => (i - 1 + slides.length) % slides.length);

  /* ========================================
     VIEWPORT VISIBILITY DETECTION
  ======================================== */

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMotion = () => setReducedMotion(motion.matches);

    const updatePage = () => setPageVisible(!document.hidden);

    updateMotion();
    updatePage();

    motion.addEventListener("change", updateMotion);

    document.addEventListener("visibilitychange", updatePage);

    let observer;

    if ("IntersectionObserver" in window && sliderRef.current) {
      observer = new IntersectionObserver(
        ([entry]) => setVisible(entry.isIntersecting),
        {
          threshold: 0.1,
        },
      );

      observer.observe(sliderRef.current);
    } else {
      setVisible(true);
    }

    return () => {
      observer?.disconnect();

      motion.removeEventListener("change", updateMotion);

      document.removeEventListener("visibilitychange", updatePage);
    };
  }, []);

  /* ========================================
     AUTOMATIC SLIDE TRANSITION
  ======================================== */

  const playing = visible && pageVisible && !reducedMotion && !keyboardFocus;

  useEffect(() => {
    if (!playing) return;

    const timer = window.setTimeout(() => {
      setActive((i) => (i + 1) % slides.length);
    }, SLIDE_DELAY);

    return () => window.clearTimeout(timer);
  }, [active, playing]);

  /* ========================================
     MOBILE TOUCH SWIPE
  ======================================== */

  function handleTouchStart(event) {
    if (event.touches.length !== 1) {
      touchRef.current = null;
      return;
    }

    const { clientX, clientY } = event.touches[0];

    touchRef.current = {
      x: clientX,
      y: clientY,
    };
  }

  function handleTouchEnd(event) {
    const start = touchRef.current;

    touchRef.current = null;

    if (!start || !event.changedTouches.length) {
      return;
    }

    const { clientX, clientY } = event.changedTouches[0];

    const dx = clientX - start.x;
    const dy = clientY - start.y;

    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        next();
      } else {
        previous();
      }
    }
  }

  /* ========================================
     HERO BANNER UI
  ======================================== */

  return (
    <section
      id="overview"
      ref={sliderRef}
      className="op-banner-slider"
      aria-label="Outpickz introduction"
      aria-roledescription="carousel"
      onFocusCapture={(event) => {
        setKeyboardFocus(event.target.matches(":focus-visible"));
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setKeyboardFocus(false);
        }
      }}
    >
      <div
        className="op-banner-stage"
        aria-live={playing ? "off" : "polite"}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchRef.current = null;
        }}
      >
        {slides.map((slide, index) => {
          const selected = index === active;
          const Heading = index === 0 ? "h1" : "h2";

          return (
            <div
              key={slide.image}
              className={`op-banner-slide ${
                selected ? "op-banner-active" : ""
              }`}
              aria-hidden={!selected}
              inert={!selected}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
            >
              {/* ========================================
                  FULL WIDTH BANNER IMAGE
              ======================================== */}

              <div className="op-banner-media">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  loading={index === 0 ? undefined : "lazy"}
                  sizes="(max-width: 1600px) 92vw, 1440px"
                  className="op-banner-image"
                />
              </div>

              {/* ========================================
                  BANNER OVERLAY CONTENT
              ======================================== */}

              <div className="op-banner-copy">
                <Heading className="op-banner-title">{slide.title}</Heading>

                <p className="op-banner-description">{slide.description}</p>

                <a
                  className="button button-primary"
                  href={siteConfig.startUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start Dropshipping
                  <Icon name="arrow" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* ========================================
          PAGINATION DOTS ONLY
      ======================================== */}

      <div
        className="op-banner-controls"
        role="group"
        aria-label="Slider controls"
      >
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            className={`op-banner-dot ${
              index === active ? "op-banner-current" : ""
            }`}
            aria-label={`Show slide ${index + 1}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </section>
  );
}
