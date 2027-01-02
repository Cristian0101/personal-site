"use client";
import { createContext, useState } from "react";

// Preserve the gallery on Back while keeping search terms out of URLs and storage.
function useSelection() {
  const [brand, setBrand] = useState("All");
  const [query, search] = useState("");
  const [type, setType] = useState("");
  const [level, setLevel] = useState("");
  return { brand, setBrand, query, search, type, setType, level, setLevel };
}
export const Selection = createContext<ReturnType<typeof useSelection> | null>(
  null,
);
export function Filters({ children }: { children: React.ReactNode }) {
  const selection = useSelection();
  return <Selection value={selection}>{children}</Selection>;
}
