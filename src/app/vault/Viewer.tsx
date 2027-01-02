"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowsOutSimple,
  DownloadSimple,
  MagnifyingGlassMinus,
  MagnifyingGlassPlus,
  X,
} from "@phosphor-icons/react";
import { LibraryLink } from "./Filters";
import { labFor } from "./lab/data";
import { Copy } from "./Editor";
import type { Edition, Slide } from "./editions";
import { SITE_URL } from "@/lib/seo";

const subscribeShare = () => () => {};
const supportsShare = () => typeof navigator.share === "function";
const textFor = (s: Slide) =>
  [s.heading, ...s.rows.map((parts) => parts.join(" · ")), s.takeaway].join(
    "\n\n",
  );
export function Viewer({
  entry,
  related,
}: {
  entry: Edition;
  related?: string;
}) {
  const { slug, brand, title, slides, featured } = entry;
  const [index, choose] = useState(0);
  const [shareError, warn] = useState(false);
  const canShare = useSyncExternalStore(
    subscribeShare,
    supportsShare,
    () => false,
  );
  const canonical = SITE_URL + "/vault/" + slug;
  async function share() {
    warn(false);
    try {
      await navigator.share({ title, url: canonical });
    } catch (reason) {
      if (!(reason instanceof DOMException && reason.name === "AbortError"))
        warn(true);
    }
  }
  const [failed, setFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<[number, number] | null>(null);
  const current = slides[index],
    count = slides.length,
    multi = count > 1,
    sales = brand === "Outflow",
    personal = entry.pillar === "Self Improvement",
    lab = labFor(entry);
  const base = "/vault/media/" + slug;
  const src = base + "/" + (index + 1) + ".jpg";
  const alt = current.heading + " · " + current.rows[0].join(" — ");
  function change(i: number) {
    if (i < 0 || i >= count) return;
    choose(i);
    setFailed(false);
    dialog.current?.scrollTo(0, 0);
  }
  const nav = multi ? (
    <div className="nm-pager">
      <button
        aria-label="Previous slide"
        aria-disabled={index === 0}
        onClick={() => change(index - 1)}
      >
        <ArrowLeft size={21} aria-hidden />
      </button>
      <span aria-live="polite">
        Slide {index + 1} of {count}
      </span>
      <button
        aria-label="Next slide"
        aria-disabled={index === count - 1}
        onClick={() => change(index + 1)}
      >
        <ArrowRight size={21} aria-hidden />
      </button>
    </div>
  ) : null;
  return (
    <>
      <div className="v-count">
        <LibraryLink />
        <div className="nm-share">
          {canShare && <button onClick={share}>Share</button>}
          <Copy label="Copy link" text={canonical} />
        </div>
      </div>
      {shareError && (
        <p role="status">Sharing unavailable. Use Copy link instead.</p>
      )}
      <div className="nm-reader" data-brand={brand}>
        <div
          className="nm-stage"
          role="region"
          aria-label={title}
          aria-roledescription={multi ? "carousel" : "graphic"}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              change(index + (e.key === "ArrowRight" ? 1 : -1));
            }
          }}
        >
          <button
            className="nm-slide"
            aria-label={"View full size · " + alt}
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
            onTouchStart={(e) => {
              const t = e.touches[0];
              start.current =
                e.touches.length === 1 ? [t.clientX, t.clientY] : null;
            }}
            onTouchEnd={(e) => {
              if (!start.current) return;
              const t = e.changedTouches[0],
                x = t.clientX - start.current[0],
                y = t.clientY - start.current[1];
              start.current = null;
              if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(y) * 1.5)
                change(index + (x < 0 ? 1 : -1));
            }}
          >
            {failed ? (
              <span role="alert">
                Image unavailable. Use the text version below.
              </span>
            ) : (
              <Image
                key={src}
                width={1080}
                height={1350}
                alt={alt}
                src={src}
                unoptimized
                loading="eager"
                onError={() => setFailed(true)}
              />
            )}
            <ArrowsOutSimple size={22} aria-hidden />
          </button>
          {nav}
          <dialog
            ref={dialog}
            aria-label="Full-size artwork"
            className="nm-modal"
            data-zoomed={zoomed}
            onClose={() => {
              setZoomed(false);
              dialog.current?.scrollTo(0, 0);
            }}
          >
            <div className="nm-modalbar">
              {nav}
              <button
                className="nm-zoom"
                aria-label={zoomed ? "Fit to screen" : "Zoom to original size"}
                onClick={() => {
                  setZoomed(!zoomed);
                  dialog.current?.scrollTo(0, 0);
                }}
              >
                {zoomed ? (
                  <MagnifyingGlassMinus size={22} aria-hidden />
                ) : (
                  <MagnifyingGlassPlus size={22} aria-hidden />
                )}
              </button>
              <button
                aria-label="Close full size"
                onClick={() => dialog.current?.close()}
              >
                <X size={24} aria-hidden />
              </button>
            </div>
            <Image width={1080} height={1350} src={src} alt={alt} unoptimized />
          </dialog>
        </div>
        <article className="nm-detail">
          <div className="v-label">
            <Image
              src={"/vault/" + brand.toLowerCase() + ".png"}
              width={30}
              height={30}
              alt=""
              unoptimized
            />
            {entry.pillar} / {entry.format}
          </div>
          <h1>{title}</h1>
          <p>{entry.use}</p>
          <div className="nm-save">
            <a href={src} download={slug + "-" + (index + 1) + ".jpg"}>
              <DownloadSimple size={19} aria-hidden />
              {multi ? "Download slide" : "Download JPG"}
            </a>
            <Copy
              key={index}
              label={current.style === "prompt" ? "Copy prompt" : "Copy text"}
              text={textFor(current)}
            />
            {multi && (
              <a href={base + "/guide.pdf"} download={slug + ".pdf"}>
                All slides · PDF
              </a>
            )}
            {featured && (
              <a href={base + "/story.jpg"} download={slug + "-story.jpg"}>
                Story · JPG
              </a>
            )}
          </div>
          <section className="nm-action">
            <h2>{entry.next}</h2>
            <a
              className="v-primary"
              href={
                personal
                  ? "/vault/lab/reset"
                  : sales
                    ? "https://outflow.academy/free"
                    : "https://bldr.academy/lite"
              }
              referrerPolicy="no-referrer"
            >
              {personal
                ? "Plan your 100 days"
                : sales
                  ? "Start Outflow Free"
                  : "Explore BLDR Lite"}{" "}
              ↗
            </a>
            <small>
              {personal
                ? "A free, adjustable practice calendar. No sign-in."
                : sales
                  ? "Free five-day tech sales challenge."
                  : "Preview the assignments and build a free plan. No email needed."}
            </small>
          </section>
          {!personal && (
            <Link className="nm-pack" href={"/vault/lab/" + lab.id}>
              Practice Lab · {lab.title} →
            </Link>
          )}
          {!personal && (
            <a
              className="nm-pack"
              href={sales ? "/vault/interview.pdf" : "/vault/operator.pdf"}
              download
            >
              {sales ? "Get the interview prep kit" : "Get the AI operator kit"}{" "}
              · Free PDF ↓
            </a>
          )}
          {related && (
            <Link className="nm-pack" href={"/vault/" + entry.related}>
              Template archive · {related} →
            </Link>
          )}
        </article>
      </div>
      <section id="guide" className="nm-transcript">
        <h2>Read the guide</h2>
        {slides.map((s, i) => (
          <details key={i} open={i === index}>
            <summary>
              {multi ? i + 1 + " / " : ""}
              {s.heading}
            </summary>
            <dl>
              {s.rows.map(([key, value, note]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>
                    {value}
                    {note && <p>{note}</p>}
                  </dd>
                </div>
              ))}
            </dl>
            <p>{s.takeaway}</p>
          </details>
        ))}
        {entry.sources?.map(([label, url]) => (
          <a key={url} href={url} referrerPolicy="no-referrer">
            {label} ↗
          </a>
        ))}
        <small>
          Northmark Vault · Original teaching examples · Revised {entry.revised}
        </small>
      </section>
    </>
  );
}
