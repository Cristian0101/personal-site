import { ImageResponse } from "next/og";
import { library } from "../../library";
import { defaults, renderOutput } from "../../output";
import { readFile } from "node:fs/promises";
export const dynamic = "force-static";
export function generateStaticParams() {
  return ["index", ...library.map((r) => r.slug)].map((id) => ({ id }));
}
export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const r = library.find((x) => x.slug === id);
  if (!r && id !== "index") return new Response(null, { status: 404 });
  const accent = !r ? "#a9ceff" : r.brand === "BLDR" ? "#c59aff" : "#f8ca67";
  const logo = await readFile(
    "public/vault/" + (r?.brand.toLowerCase() ?? "northmark") + ".png",
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: !r ? "#080e1d" : r.brand === "BLDR" ? "#07040b" : "#090909",
        color: "#ffffff",
        padding: 78,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          fontSize: 35,
          color: accent,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={"data:image/png;base64," + logo.toString("base64")}
          width={54}
          height={54}
          alt=""
        />
        &nbsp; The Vault · {r?.brand ?? "Free resources"}
      </div>
      <div style={{ fontSize: 82, letterSpacing: -4, lineHeight: 1 }}>
        {r?.title ?? "Everything I wish I had when I started."}
      </div>
      <div style={{ fontSize: 34 }}>
        {r
          ? renderOutput(r, defaults(r)).split("\n")[0]
          : "Break into tech sales  /  Build with AI"}
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
