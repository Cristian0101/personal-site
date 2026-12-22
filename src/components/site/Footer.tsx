import { Arrow, Brand } from "../monochrome/Mark";
import Link from "next/link";
import { moreSections, profileLinks } from "@/lib/nav";

export function Footer() {
  return (
    <div className="mono site-end">
      <footer>
        <nav className="footer-paths" aria-label="Explore">
          {[{ label: "Start here", href: "/start" }, ...moreSections].map(({ label, href }) => (
            <Link href={href} key={href}>
              {label} <Arrow />
            </Link>
          ))}
        </nav>
        <div className="name">
          Cristian <span>Sanchez-Aguilera</span>
        </div>
        <div className="contacts">
          <Brand />
          {Object.entries(profileLinks).map(([name, href]) => (
            <a key={name} href={href}>
              {name} <Arrow dir="ext" />
            </a>
          ))}
          <a href="#top" className="toTop">
            Back to top <Arrow dir="up" />
          </a>
        </div>
      </footer>
    </div>
  );
}
