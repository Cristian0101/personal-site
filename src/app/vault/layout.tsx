import { Filters } from "./Filters";
import Image from "next/image";
import Link from "next/link";
import "./vault.css";

export const viewport = { themeColor: "#050609" };

export default function Vault({ children }: { children: React.ReactNode }) {
  return (
    <main className="vault" id="main">
      <header className="nm-bar">
        <Link href="/" className="nm-brand" aria-label="Cristian Sanchez-Aguilera, home">
          <Image
            src="/vault/cristian-office.webp"
            alt="Cristian Sanchez-Aguilera in New York"
            width={52}
            height={52}
            unoptimized
          />
          <span>Cristian<span className="nm-surname"> Sanchez-Aguilera</span></span>
        </Link>
        <nav aria-label="Vault">
          <Link href="/vault">The Vault</Link>
          <Link className="lab-jump" href="/vault/lab">
            Practice Lab ↗
          </Link>
          <Link href="/vault#packs">
            Free packs <span aria-hidden>↗</span>
          </Link>
          <Link href="/links">Links</Link>
        </nav>
      </header>
      <Filters>{children}</Filters>
      <footer className="nm-end">
        <Link href="/vault">
          <Image
            src="/vault/northmark.png"
            alt=""
            width={26}
            height={26}
            unoptimized
          />
          Northmark Vault
        </Link>
        <Link href="/vault/archive">Template archive</Link>
        <Link href="#top">Back to top ↑</Link>
      </footer>
    </main>
  );
}
