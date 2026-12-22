"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { primarySections, librarySections, moreSections, profileLinks } from "@/lib/nav";
import { Arrow, Brand } from "../monochrome/Mark";
import { useDisclosure } from "../monochrome/Disclosure";
import { Customize } from "./Appearance";

export function Header() {
  const path = usePathname();
  const { root, trigger, open, setOpen } = useDisclosure();
  const editorial = path === "/" || path === "/northmark" || path === "/start" || path === "/now";
  return (
    <div
      className={
        "mono site-heading " +
        (path === "/" ? "home-heading" : editorial ? "letter-heading" : "library-heading")
      }
    >
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header
        ref={root}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Brand />
        <button
          className="toggle"
          ref={trigger}
          aria-controls="nav"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
        <nav id="nav" aria-label="Primary">
          {[...(editorial ? primarySections : librarySections), ...moreSections].map(({ href, label }) => {
            const current =
              path === href || path.startsWith(href + "/") || (path === "/rules" && href === "/blog");
            return (
              <Link
                key={href}
                className={moreSections.some((item) => item.href === href) ? "menu-more" : undefined}
                prefetch={editorial ? null : false}
                href={current && path === "/northmark" ? "#top" : href}
                aria-current={current ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
          {editorial && (
            <a className="social" href={profileLinks.LinkedIn}>
              LinkedIn <Arrow dir="ext" />
            </a>
          )}
        </nav>
        {!editorial && (
          <div className="preferences">
            <Customize key={path} />
          </div>
        )}
      </header>
    </div>
  );
}
