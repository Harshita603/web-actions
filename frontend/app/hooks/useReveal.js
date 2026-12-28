import { useEffect } from "react";

// Scroll reveal, played once. Only elements that start below the fold are hidden, so nothing
// visible on load ever flickers, and nothing is hidden when reduced motion is requested.
const TARGETS = "main :is(ul, ol, dl) > *, main .max-w-2xl, main .space-y-3 > .glass, main details";
const SKIP = "[data-no-reveal], [data-no-reveal] *, .bubbles, .bubbles *";

export default function useReveal(key, enabled) {
  useEffect(() => {
    if (!enabled || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = [];
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        io.unobserve(el);
        el.setAttribute("data-in", "");
        // Hand the element back to its normal styles afterwards, so hover effects keep their own timing.
        timers.push(setTimeout(() => { el.removeAttribute("data-reveal"); el.removeAttribute("data-in"); el.style.removeProperty("--i"); }, 1300));
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    // All of the work waits for an idle moment after load; reads happen before writes to avoid repeated layouts.
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 200));
    const start = idle(() => {
      const below = [...document.querySelectorAll(TARGETS)].filter((el) => !el.matches(SKIP) && el.getBoundingClientRect().top >= innerHeight);
      below.forEach((el) => {
        el.style.setProperty("--i", Math.min([...el.parentElement.children].indexOf(el), 5));
        el.setAttribute("data-reveal", "");
        io.observe(el);
      });
    }, { timeout: 1500 });
    return () => { (window.cancelIdleCallback || clearTimeout)(start); io.disconnect(); timers.forEach(clearTimeout); document.querySelectorAll("[data-reveal]").forEach((el) => el.removeAttribute("data-reveal")); };
  }, [key, enabled]);
}
