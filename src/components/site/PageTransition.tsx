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
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches && fade?.playState !== "running")
            entry.target.animate(
              [
                { opacity: 0.58, transform: "translateY(16px)" },
                { opacity: 1, transform: "none" },
              ],
              { duration: 660, easing },
            );
        }
      },
      { rootMargin: "0px 0px -3% 0px" },
    );
    pane
      .querySelectorAll(
        ".chapter,.timeline,.roots,.letterBody,.workHead,.companies,.promise,.journey [role=group],#nextStep,.horizonRows>div,.writing,.essays,.pathGrid,.prose section+section,.book-section,.resource-section,.writing-index,.now-entry,.now-goal,.field-body section,.field-exercise,.guide-list li",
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
