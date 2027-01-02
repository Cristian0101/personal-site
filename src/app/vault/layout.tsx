import { Filters } from "./Filters";
import Image from "next/image";
import Link from "next/link";
import { northmark } from "@/lib/platforms";
import "./vault.css";
export default function Vault({ children }: { children: React.ReactNode }) {
  return (
    <main className="vault" id="main">
      <header>
        <Link href="/vault">
          <Image src={northmark.logo} width={25} height={28} alt="" />
          Northmark Vault
        </Link>
        <Link href="/">Cristian Sanchez-Aguilera ↗</Link>
      </header>
      <Filters>{children}</Filters>
      <footer>
        <span>Get new resources</span> Email updates are off. Bookmark the Vault
        for new additions. <Link href="/links">All links ↗</Link>
      </footer>
    </main>
  );
}
