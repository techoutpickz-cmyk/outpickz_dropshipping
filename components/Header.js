"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

import Image from "next/image";
import Icon from "./Icons";
import { siteConfig } from "./site-config";

const navigation = [
  ["Overview", "overview"],
  ["What is Dropshipping?", "what-is-dropshipping"],
  ["Who Can Start", "who-can-start"],
  ["How it Works", "how-it-works"],
  ["Why Choose Outpickz", "why-outpickz"],
  ["How You Earn", "how-you-earn"],
  ["FAQs", "faqs"],
];

const sectionIds = [
  "overview",
  "what-is-dropshipping",
  "who-can-start",
  "how-it-works",
  "why-outpickz",
  "how-you-earn",
  "faqs",
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("overview");

  const headerRef = useRef(null);
  const frameRef = useRef(null);

  const sharedSectionPreference = useRef("what-is-dropshipping");

  /* ========================================
     RESTORE SCROLL POSITION ON REFRESH
  ======================================== */

  useLayoutEffect(() => {
    // Allow the browser to restore scroll position
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "auto";
    }

    const height = headerRef.current?.offsetHeight || 80;

    document.documentElement.style.setProperty(
      "--sticky-header-offset",
      `${height + 16}px`,
    );

    const syncHash = () => {
      const id = window.location.hash.slice(1);

      if (!sectionIds.includes(id)) return;

      if (id === "what-is-dropshipping" || id === "who-can-start") {
        sharedSectionPreference.current = id;
      }

      setActive(id);
    };

    syncHash();

    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);

    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, []);

  /* ========================================
     AUTOMATIC ACTIVE SECTION DETECTION
  ======================================== */

  useEffect(() => {
    const updateActiveSection = () => {
      const headerHeight = headerRef.current?.offsetHeight || 80;

      const scrollPosition = window.scrollY;

      // Highlight Overview at the top
      if (scrollPosition <= 10) {
        setActive("overview");
        return;
      }

      const detectionPoint = headerHeight + 40;

      const sections = sectionIds
        .map((id) => {
          const element = document.getElementById(id);

          if (!element) return null;

          return {
            id,
            top: element.getBoundingClientRect().top,
          };
        })
        .filter(Boolean)
        .sort((a, b) => a.top - b.top);

      let currentSection = "overview";
      let currentTop = -Infinity;

      sections.forEach(({ id, top }) => {
        if (top <= detectionPoint) {
          if (Math.abs(top - currentTop) <= 4) {
            // Handle sections displayed side by side
            if (id === sharedSectionPreference.current) {
              currentSection = id;
            }
          } else {
            currentSection = id;
            currentTop = top;
          }
        }
      });

      // Highlight FAQs at the bottom
      const isAtBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 10;

      if (isAtBottom) {
        currentSection = "faqs";
      }

      setActive(currentSection);
    };

    const handleScroll = () => {
      if (frameRef.current !== null) return;

      frameRef.current = window.requestAnimationFrame(() => {
        updateActiveSection();
        frameRef.current = null;
      });
    };

    /* Measure sticky navbar height */

    const updateHeaderHeight = () => {
      const height = headerRef.current?.offsetHeight || 80;

      document.documentElement.style.setProperty(
        "--sticky-header-offset",
        `${height + 16}px`,
      );

      handleScroll();
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", updateHeaderHeight);

    let resizeObserver;

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(updateHeaderHeight);

      if (headerRef.current) {
        resizeObserver.observe(headerRef.current);
      }

      const mainContent = document.getElementById("main-content");

      if (mainContent) {
        resizeObserver.observe(mainContent);
      }
    }

    updateHeaderHeight();
    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", handleScroll);

      window.removeEventListener("resize", updateHeaderHeight);

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }

      resizeObserver?.disconnect();
    };
  }, []);

  /* ========================================
     CLOSE MOBILE MENU WITH ESCAPE
  ======================================== */

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  /* ========================================
     SMOOTH SCROLL ON NAVIGATION CLICK
  ======================================== */

  const handleNavigation = (event, id) => {
    // Preserve modified clicks
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    const section = document.getElementById(id);

    if (!section) return;

    event.preventDefault();

    // Keep the selected section in the URL
    const hash = `#${id}`;

    if (window.location.hash !== hash) {
      window.history.pushState(window.history.state, "", hash);
    }

    if (id === "what-is-dropshipping" || id === "who-can-start") {
      sharedSectionPreference.current = id;
    }

    setActive(id);
    setOpen(false);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const behavior = prefersReducedMotion ? "instant" : "smooth";

    // Return to top only when Overview is clicked
    if (id === "overview") {
      window.scrollTo({
        top: 0,
        behavior,
      });

      return;
    }

    // Scroll to selected section
    section.scrollIntoView({
      behavior,
      block: "start",
    });
  };

  /* ========================================
     HEADER DESIGN
  ======================================== */

  return (
    <header className="site-header" ref={headerRef}>
      <div className="container header-inner">
        {/* Outpickz Logo */}

        <a
          className="brand"
          href="#overview"
          onClick={(event) => handleNavigation(event, "overview")}
          aria-label="Outpickz home"
        >
          <Image
            src="/images/logo.webp"
            alt="Outpickz"
            width={2048}
            height={754}
            priority
            unoptimized
          />
        </a>

        {/* Mobile Menu Button */}

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>

        {/* Navigation Links */}

        <nav
          id="primary-navigation"
          className={`navigation ${open ? "is-open" : ""}`}
          aria-label="Primary navigation"
        >
          {navigation.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "active" : ""}
              aria-current={active === id ? "location" : undefined}
              onClick={(event) => handleNavigation(event, id)}
            >
              {label}
            </a>
          ))}

          {/* Mobile Start Dropshipping Button */}

          <a
            className="button button-soft mobile-start"
            href={siteConfig.startUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Start Dropshipping
            <Icon name="arrow" />
          </a>
        </nav>

        {/* Desktop Start Dropshipping Button */}

        <a
          className="button button-soft desktop-start"
          href={siteConfig.startUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Start Dropshipping
          <Icon name="arrow" />
        </a>
      </div>
    </header>
  );
}
