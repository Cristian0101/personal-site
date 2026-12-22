"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Store a fraction of the reading area, independent of font size and line wraps.
// A return visit offers a choice so deep links and browser history keep priority.
export function ReadingProgress({ id, children }: { id: string; children: ReactNode }) {
  const meter = useRef<HTMLSpanElement>(null);
  const resume = useRef<() => void>(null);
  const [bookmark, setBookmark] = useState(0);

  useEffect(() => {
    const bar = meter.current;
    const dialog = bar?.closest("dialog");
    const scope = dialog ?? bar?.closest("main");
    const body = scope?.querySelector<HTMLElement>("[data-reading-body]");
    if (!bar || !body) return;

    const key = "origin-reading:" + id;
    const scroller = dialog ?? window;
    const header = dialog?.querySelector<HTMLElement>(".bar");
    let frame = 0;
    let timer = 0;
    let pending: number | undefined;
    let scrolled = false;
    let finished = false;
    let bookmarkValue = 0;

    function save() {
      if (pending === undefined) return;
      try {
        if (pending >= 1) localStorage.removeItem(key);
        else localStorage.setItem(key, String(pending));
      } catch {
        // No storage access is needed for the progress indicator.
      }
      pending = undefined;
    }

    const range = () => {
      const y = dialog?.scrollTop ?? window.scrollY;
      const origin = dialog ? dialog.getBoundingClientRect().top + dialog.clientTop : 0;
      const rect = body.getBoundingClientRect();
      const top = rect.top - origin + y;
      const end = top + rect.height - (dialog?.clientHeight ?? window.innerHeight);
      const start = Math.max(0, top - (header?.clientHeight ?? 0) - 20);
      return { y, start, length: end - start };
    };

    const update = () => {
      frame = 0;
      const { y, start, length } = range();
      const fraction = length > 0 ? Math.min(1, Math.max(0, (y - start) / length)) : 0;
      const percent = Math.round(fraction * 100);
      bar.hidden = length <= 0;
      bar.setAttribute("aria-valuenow", String(percent));
      (header ?? bar).style.setProperty("--read", String(fraction));
      if (scrolled && percent > 0 && !document.hidden && !finished) {
        // Scrolling back up to the navigation shouldn't mark a finished piece unread.
        finished = percent === 100;
        pending = finished ? 1 : fraction;
        window.clearTimeout(timer);
        timer = window.setTimeout(save, 180);
        if (bookmarkValue) {
          bookmarkValue = 0;
          setBookmark(0);
        }
      }
      scrolled = false;
    };

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function scroll() {
      scrolled = true;
      schedule();
    }
    function flush() {
      if (scrolled && body?.isConnected) {
        cancelAnimationFrame(frame);
        update();
      }
      save();
    }

    resume.current = () => {
      const { start, length } = range();
      body.focus({ preventScroll: true });
      scroller.scrollTo({ top: start + bookmarkValue * length, behavior: "instant" });
      setBookmark(0);
    };
    frame = requestAnimationFrame(() => {
      const { y, start, length } = range();
      if (length > 0 && y <= start) {
        try {
          const saved = Number(localStorage.getItem(key));
          if (saved > 0 && saved < 1) {
            bookmarkValue = saved;
            setBookmark(Math.round(saved * 100));
          }
        } catch {
          // Browsers may block reads as well as writes.
        }
      }
      update();
    });
    const observer = new ResizeObserver(schedule);
    observer.observe(body);
    if (dialog) observer.observe(dialog);
    scroller.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", save);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      observer.disconnect();
      scroller.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", save);
      header?.style.removeProperty("--read");
      save();
    };
  }, [id]);

  return (
    <div className="reading-meta">
      <span
        ref={meter}
        className="reading-meter"
        role="progressbar"
        aria-label="Reading progress"
        aria-valuenow={0}
      />
      <span>{children}</span>
      {bookmark > 0 && (
        <button type="button" onClick={() => resume.current?.()}>
          Continue reading · {bookmark}% <span aria-hidden="true">↓</span>
        </button>
      )}
    </div>
  );
}
