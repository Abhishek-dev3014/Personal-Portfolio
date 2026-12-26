"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type Lenis from "lenis";

const targets = [
  ".section-heading", ".experience-list details",
  ".profile > p", ".skills > div", ".contact-invite", ".contact-details > div",
].join(",");

// Ease wheel input on desktop. Native touch, keyboard, anchor and history scrolling
// remain in the browser's hands. Only request frames while a wheel glide is active.
function desktopScroll() {
  const desktop = matchMedia("(hover: hover) and (pointer: fine) and (min-width: 761px)");
  let engine: Lenis | undefined;
  let frame = 0;
  let disposed = false;

  function tick(time: number) {
    engine?.raf(time);
    frame = engine?.isScrolling === "smooth" ? requestAnimationFrame(tick) : 0;
  }

  function stopGlide() {
    if (engine?.isScrolling === "smooth") {
      engine.stop();
      engine.start();
    }
  }

  async function setup() {
    cancelAnimationFrame(frame);
    frame = 0;
    engine?.destroy();
    engine = undefined;
    if (!desktop.matches) return;
    const module = await import("lenis").catch(() => null);
    if (!module) return; // Keep native scrolling if the optional chunk can't load.
    if (disposed || !desktop.matches || engine) return;

    engine = new module.default({
      lerp: 0.15,
      syncTouch: false,
      stopInertiaOnNavigate: true,
      virtualScroll: ({ event }) => {
        if (event.type !== "wheel" || document.querySelector("dialog[open]")) return false;
        if (!frame) {
          // Restart the clock before the first delta following an idle period.
          engine?.raf(performance.now());
          frame = requestAnimationFrame(tick);
        }
        return true;
      },
    });
  }

  void setup();
  desktop.addEventListener("change", setup);
  window.addEventListener("pointerdown", stopGlide, { passive: true });
  window.addEventListener("keydown", stopGlide);
  return () => {
    disposed = true;
    desktop.removeEventListener("change", setup);
    window.removeEventListener("pointerdown", stopGlide);
    window.removeEventListener("keydown", stopGlide);
    cancelAnimationFrame(frame);
    engine?.destroy();
  };
}

function scrollEffects() {
  const hero = document.querySelector<HTMLElement>(".hero");
  const bar = document.querySelector<HTMLElement>(".scroll-progress");
  let frame = 0;
  let limit = 0;
  let heroHeight = 0;

  function paint() {
    frame = 0;
    const y = Math.max(0, window.scrollY);
    if (hero && heroHeight && y < heroHeight + 150) {
      const ratio = Math.min(1, y / heroHeight);
      hero.style.setProperty("--drift", `${ratio * Math.min(heroHeight * 0.085, 63)}px`);
      hero.style.setProperty("--orbit", `${ratio * 78}deg`);
    }
    if (bar) bar.style.transform = `scaleX(${limit > 0 ? Math.min(1, y / limit) : 0})`;
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function measure() {
    heroHeight = hero?.offsetHeight ?? 0;
    limit = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    schedule();
  }

  const resize = new ResizeObserver(measure);
  resize.observe(document.body);
  if (hero) resize.observe(hero);
  measure();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", measure);

  const stopReveal = revealItems(document.querySelectorAll(targets));

  return () => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", measure);
    cancelAnimationFrame(frame);
    resize.disconnect();
    stopReveal();
    hero?.style.removeProperty("--drift");
    hero?.style.removeProperty("--orbit");
    bar?.style.removeProperty("transform");
  };
}

// Keep everything readable before hydration and when motion is disabled.
export function revealItems(items: NodeListOf<Element>) {
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveal.unobserve(entry.target);
      entry.target.classList.add("in-view");
    }
  }, { rootMargin: "0px 0px 24px 0px" });
  items.forEach((item) => {
    if (!item.classList.contains("in-view")) reveal.observe(item);
  });
  return () => reveal.disconnect();
}

export function Motion() {
  const path = usePathname();

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup: (() => void) | undefined;
    function sync() {
      cleanup?.();
      cleanup = undefined;
      if (reduced.matches) return;
      const removeScroll = desktopScroll();
      const removeEffects = scrollEffects();
      cleanup = () => {
        removeScroll();
        removeEffects();
      };
    }
    sync();
    reduced.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
      cleanup?.();
    };
  }, [path]);

  return null;
}
