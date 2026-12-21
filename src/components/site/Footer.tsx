import { Arrow, Brand } from "../monochrome/Mark";
import { profileLinks } from "@/lib/nav";

export function Footer() {
  return (
    <div className="mono site-end">
      <footer>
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
