"use client";

import { useEffect, useRef } from "react";

/** Native details remains fully usable before hydration or without JavaScript. */
export default function AnimatedDetails({ children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    const summary = element.querySelector("summary");
    const content = summary.nextElementSibling;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation;
    let expanded = element.open;
    element.dataset.expanded = String(expanded);

    function settle() {
      animation?.cancel();
      animation = null;
      element.open = expanded;
      element.style.height = "";
      element.style.overflow = "";
      content.inert = !expanded;
      summary.setAttribute("aria-expanded", String(expanded));
    }

    function toggle(event) {
      event.preventDefault();
      const start = element.getBoundingClientRect().height;
      expanded = !expanded;
      element.dataset.expanded = String(expanded);
      summary.setAttribute("aria-expanded", String(expanded));
      if (!expanded && content.contains(document.activeElement)) summary.focus();
      animation?.cancel();
      animation = null;
      element.style.height = "";
      content.inert = !expanded;
      if (reduced.matches || !element.animate) return settle();

      // Measure both natural states, then animate from the current visual height.
      element.open = expanded;
      const end = element.getBoundingClientRect().height;
      element.open = true;
      element.style.overflow = "hidden";
      element.style.height = `${start}px`;
      animation = element.animate(
        { height: [`${start}px`, `${end}px`] },
        { duration: 460, easing: "cubic-bezier(.22,1,.36,1)" }
      );
      animation.onfinish = settle;
    }

    summary.addEventListener("click", toggle);
    reduced.addEventListener("change", settle);
    window.addEventListener("resize", settle);
    return () => {
      animation?.cancel();
      summary.removeEventListener("click", toggle);
      reduced.removeEventListener("change", settle);
      window.removeEventListener("resize", settle);
    };
  }, []);

  return <details ref={ref} {...props}>{children}</details>;
}
