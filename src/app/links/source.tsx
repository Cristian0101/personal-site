"use client";

import { useEffect } from "react";

// Keep the static page independent of query strings. No storage or outbound tags.
export function Source() {
  useEffect(() => {
    const page = document.getElementById("main");
    const values = new URLSearchParams(location.search).getAll("from");
    const source = values.length === 1 ? values[0] : null;
    if (page) page.dataset.source = source === "instagram" || source === "x" ? source : "direct";
  }, []);
  return null;
}
