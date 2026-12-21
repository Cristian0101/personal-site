import Image from "next/image";
import Link from "next/link";

export function Arrow({ dir = "right" }: { dir?: "ext" | "left" | "right" | "down" | "up" | "close" }) {
  return (
    <svg className={"icon " + dir} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={
          dir === "ext"
            ? "M4 20 20 4M5 4h15v15"
            : dir === "close"
              ? "M4 4l16 16M4 20 20 4"
              : "M2 12h19m-8-8 8 8-8 8"
        }
      />
    </svg>
  );
}
export function Brand() {
  return (
    <Link className="brand" href="/#top" prefetch={false} aria-label="Cristian Sanchez-Aguilera, home">
      <Image src="/monochrome/cs.svg" alt="" width={48} height={32} unoptimized loading="eager" />
    </Link>
  );
}
