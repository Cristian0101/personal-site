import Image from "next/image";
import { Gallery } from "./Gallery";
import { meta } from "./seo";
export const metadata = meta();
export default function Page() {
  return (
    <>
      <section className="v-hero">
        <div>
          <div className="v-label">
            Free resources by Cristian Sanchez-Aguilera
          </div>
          <h1>
            Everything I wish
            <br />I had <em>when I started.</em>
          </h1>
          <p>Free tools to build your career and business.</p>
          <a className="v-primary" href="#library">
            Browse the Vault ↓
          </a>
        </div>
        <Image
          src="/vault/cristian-office.webp"
          width={960}
          height={1139}
          unoptimized
          preload
          alt="Cristian Sanchez-Aguilera in a New York office overlooking the skyline"
        />
      </section>
      <Gallery />
    </>
  );
}
