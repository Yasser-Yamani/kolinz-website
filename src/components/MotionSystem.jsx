"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Progressive enhancements: no hidden server content and no scroll hijacking. */
export default function MotionSystem() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const targets = [...document.querySelectorAll("[data-reveal]")];
    const steps = [...document.querySelectorAll("[data-timeline-step]")];
    const animations = new Set();
    let frame = 0;
    let pointerFrame = 0;
    let pointerTarget;
    let pointerX = 0;
    let pointerY = 0;
    let observer;

    function show(element, animate = false, delay = 0) {
      if (element.dataset.revealState !== "pending") return;
      element.dataset.revealState = "visible";
      observer?.unobserve(element);
      if (!animate || reduced.matches || !element.animate) return;
      const animation = element.animate(
        [{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }],
        { duration: 780, delay, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }
      );
      animations.add(animation);
      animation.onfinish = () => animations.delete(animation);
    }

    if (!reduced.matches && "IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }, index) => {
          if (isIntersecting) show(target, true, Math.min(index, 4) * 60);
        });
      }, { threshold: 0, rootMargin: "0px 0px -32px 0px" });
      targets.forEach((element) => {
        // Already visible content never disappears during hydration.
        if (element.getBoundingClientRect().top >= window.innerHeight) {
          element.dataset.revealState = "pending";
          observer.observe(element);
        }
      });
    }

    function focusReveal(event) {
      let node = event.target;
      while (node && node !== document.body) {
        if (node.dataset?.revealState === "pending") show(node);
        node = node.parentElement;
      }
    }

    function updateTimeline() {
      frame = 0;
      const line = window.innerHeight * 0.62;
      steps.forEach((step) => {
        const rect = step.getBoundingClientRect();
        const progress = reduced.matches ? 1 : Math.max(0, Math.min(1, (line - rect.top - 70) / Math.max(1, rect.height - 70)));
        step.style.setProperty("--step-progress", String(progress));
        step.dataset.reached = String(reduced.matches || rect.top < line);
      });
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(updateTimeline); }
    function preferenceChange() {
      if (reduced.matches) {
        targets.forEach((element) => show(element));
        animations.forEach((animation) => animation.cancel());
        animations.clear();
        observer?.disconnect();
      }
      schedule();
    }
    function resetPointer() {
      cancelAnimationFrame(pointerFrame);
      pointerFrame = 0;
      if (pointerTarget) {
        pointerTarget.style.removeProperty("--pointer-x");
        pointerTarget.style.removeProperty("--pointer-y");
      }
      pointerTarget = null;
    }
    function move(event) {
      if (!fine.matches || reduced.matches) return;
      const target = event.target.closest("[data-glow], .k-button");
      if (target !== pointerTarget) resetPointer();
      if (!target) return;
      pointerTarget = target;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!pointerFrame) pointerFrame = requestAnimationFrame(() => {
        pointerFrame = 0;
        if (!pointerTarget) return;
        const rect = pointerTarget.getBoundingClientRect();
        pointerTarget.style.setProperty("--pointer-x", `${pointerX - rect.left}px`);
        pointerTarget.style.setProperty("--pointer-y", `${pointerY - rect.top}px`);
      });
    }

    updateTimeline();
    document.addEventListener("focusin", focusReveal);
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", resetPointer);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", preferenceChange);
    return () => {
      observer?.disconnect();
      targets.forEach((element) => delete element.dataset.revealState);
      animations.forEach((animation) => animation.cancel());
      cancelAnimationFrame(frame);
      resetPointer();
      document.removeEventListener("focusin", focusReveal);
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", resetPointer);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", preferenceChange);
    };
  }, [pathname]);

  return null;
}
