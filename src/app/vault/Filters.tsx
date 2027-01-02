"use client";
import Link from "next/link";
import { createContext, useContext, useState } from "react";

// Preserve the gallery on Back while keeping search terms out of URLs and storage.
function useSelection() {
  const [back, setBack] = useState("library");
  const [query, search] = useState("");
  const [type, setType] = useState("");
  const [level, setLevel] = useState("");
  return { back, setBack, query, search, type, setType, level, setLevel };
}
export const Selection = createContext<ReturnType<typeof useSelection> | null>(
  null,
);
export function Filters({ children }: { children: React.ReactNode }) {
  const selection = useSelection();
  return <Selection value={selection}>{children}</Selection>;
}

export function LibraryLink() {
  const selection = useContext(Selection);
  return (
    <Link href={"/vault#" + (selection?.back ?? "library")}>
      ← Back to library
    </Link>
  );
}
