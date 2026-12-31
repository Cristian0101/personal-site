"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

// The router owns scrolling and history. Horizontal gestures belong to local controls.
export function PageTransition({ children }: { children: ReactNode }) {
  const path = usePathname();
  const node = useRef<HTMLDivElement>(null);
  const last = useRef(path);
  useEffect(() => {
    const pane = node.current;
    const changed = last.current !== path;
    last.current = path;
    if (!pane || matchMedia("(prefers-reduced-motion: reduce)").matches || !pane.animate) return;
    const easing = "cubic-bezier(.22,.78,.18,1)";
    const fade = changed
      ? pane.animate([{ opacity: 0.75 }, { opacity: 1 }], { duration: 240, easing })
      : null;
    if (!("IntersectionObserver" in window)) return;
    // Replay the illustrated sections on re-entry. Ordinary reading blocks
    // keep their one-time reveal so they stay still when scrolling back up.
    const illustrated =
      ".origin-logo,.home .letterBody,.home .paths,.ecosystem-rail,.home .horizonRows > div,.home .essays";
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target.matches(illustrated)) {
            entry.target.toggleAttribute("data-in-view", entry.isIntersecting);
            continue;
          }
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches && fade?.playState !== "running")
            entry.target.animate(
              [
                { opacity: 0.28, transform: "translateY(24px)" },
                { opacity: 1, transform: "none" },
              ],
              {
                duration: 670,
                easing,
                delay: Number(entry.target.getAttribute("data-reveal")) * 1000,
                fill: "backwards",
              },
            );
        }
      },
      { rootMargin: "0px 0px -3% 0px" },
    );
    pane
      .querySelectorAll(
        illustrated +
          ",[data-reveal],.timeline,.roots,.prose section+section,.book-section,.resource-section,.writing-index,.now-entry,.now-goal,.field-body section,.field-exercise,.guide-list li",
      )
      .forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      fade?.cancel();
    };
  }, [path]);
  return (
    <div className="page-stage" ref={node}>
      {children}
    </div>
  );
}
