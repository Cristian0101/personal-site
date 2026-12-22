"use client";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { guideTime, library } from "@/lib/reading";
import { guidePath } from "@/lib/field-guides";
import { ReadingProgress } from "@/components/site/ReadingProgress";
import { Arrow } from "./Mark";

function listen(update: () => void) {
  window.addEventListener("hashchange", update);
  window.addEventListener("popstate", update);
  return () => {
    window.removeEventListener("hashchange", update);
    window.removeEventListener("popstate", update);
  };
}
function currentGuide() {
  const id = location.hash.slice("#guide-".length);
  return location.hash.startsWith("#guide-") && Object.hasOwn(library, id)
    ? (id as keyof typeof library)
    : null;
}

export function Reader() {
  const guide = useSyncExternalStore(listen, currentGuide, () => null);
  const dialog = useRef<HTMLDialogElement>(null);
  const pageState = useRef<unknown>(null);
  const origin = useRef<{ link: HTMLElement; y: number } | null>(null);
  useEffect(() => {
    // Typing just a new fragment can create a native entry without router state.
    // Keep this page's entry so closing a guide stays a same-document edit.
    pageState.current = history.state;
    function open(e: MouseEvent) {
      if (e.defaultPrevented || e.button || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#guide-"]');
      if (!link) return;
      e.preventDefault();
      origin.current = { link, y: window.scrollY };
      history.pushState({ ...(history.state ?? pageState.current), reading: true }, "", link.hash);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);
  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (guide) {
      if (!node.open) node.showModal();
      node.scrollTop = 0;
    } else if (node.open) {
      node.close();
    }
  }, [guide]);
  function dismiss() {
    if (history.state?.reading) {
      history.back();
      return;
    }
    history.replaceState(
      { ...(history.state ?? pageState.current), reading: false },
      "",
      location.pathname + location.search,
    );
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }
  return (
    <dialog
      id="reader"
      ref={dialog}
      aria-labelledby="readerTitle"
      onClose={() => {
        // Fragment navigation can reclaim focus after popstate and before close.
        const previous = origin.current;
        // A fast Tab or pointer action may already have moved to a new control.
        const focused = document.activeElement;
        if (focused !== document.body && focused !== previous?.link) return;
        if (previous?.link.isConnected && !dialog.current?.open) {
          previous.link.focus({ preventScroll: true });
          window.scrollTo({ top: previous.y, behavior: "instant" });
        }
      }}
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        if (e.target !== e.currentTarget) return;
        const r = e.currentTarget.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dismiss();
      }}
    >
      <div className="bar">
        <span className="eyebrow">Cristian Sanchez-Aguilera</span>
        <button aria-label="Close article" onClick={dismiss}>
          <Arrow dir="close" />
        </button>
      </div>
      {guide && <Guide key={guide} id={guide} />}
    </dialog>
  );
}
function Guide({ id }: { id: keyof typeof library }) {
  const [title, intro, ...parts] = library[id];
  const [label, url] = parts[parts.length - 1];
  return (
    <article>
      <ReadingProgress id={"guide-" + id}>
        {guideTime(id)} ·{" "}
        <Link className="guide-full" href={guidePath(id)}>
          Open full guide <Arrow />
        </Link>
      </ReadingProgress>
      <h2 id="readerTitle">{title}</h2>
      <div data-reading-body tabIndex={-1}>
        <p>{intro}</p>
        {parts.slice(0, -1).map(([heading, text]) => (
          <section key={heading}>
            <h3>{heading}</h3>
            <p>{text}</p>
          </section>
        ))}
      </div>
      <a href={url} className="button">
        {label} <Arrow dir={url.startsWith("/") ? "right" : "ext"} />
      </a>
      <Link className="guide-subscribe" href="/blog#subscribe">
        Get my next Origin essay by email <Arrow />
      </Link>
    </article>
  );
}
