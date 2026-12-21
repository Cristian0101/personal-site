"use client";
import { useEffect, useState } from "react";
import { Arrow } from "@/components/monochrome/Mark";
import { useDisclosure } from "@/components/monochrome/Disclosure";

export function Contents({ chapters }: { chapters: { id: string; label: string }[] }) {
  const { root, trigger, open, setOpen } = useDisclosure();
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const parts = chapters.map(({ id }) => document.getElementById(id));
    let frame = 0;
    function update() {
      frame = 0;
      const line = Math.max(100, innerHeight * 0.24);
      let current = 0;
      parts.forEach((part, i) => {
        if (part && part.getBoundingClientRect().top <= line) current = i;
      });
      setIndex(current);
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const events = ["scroll", "resize", "pageshow", "load", "hashchange"];
    events.forEach((e) => window.addEventListener(e, queue, { passive: true }));
    const observer = new ResizeObserver(queue);
    observer.observe(document.body);
    queue();
    return () => {
      events.forEach((e) => window.removeEventListener(e, queue));
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [chapters]);
  return (
    <nav className="contents-rail" ref={root} aria-label="In this letter">
      <div className="eyebrow">In this letter</div>
      <button
        ref={trigger}
        aria-controls="chapters"
        className="jump"
        aria-expanded={open}
        aria-label={"In this letter, " + chapters[index].label}
        onClick={() => setOpen(!open)}
      >
        <span>{chapters[index].label}</span>
        <Arrow dir="down" />
      </button>
      <div id="chapters">
        {chapters.map(({ id, label }, i) => (
          <a
            href={"#" + id}
            key={id}
            aria-current={i === index ? "location" : undefined}
            onClick={() => {
              setOpen(false);
              document.getElementById(id)?.focus({ preventScroll: true });
            }}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
