"use client";

import { useEffect, useState } from "react";

export function CopyLink() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (message !== "Link copied") return;
    const timeout = window.setTimeout(() => setMessage(""), 2500);
    return () => window.clearTimeout(timeout);
  }, [message]);
  async function copy() {
    const url = location.origin + location.pathname;
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied");
    } catch {
      setMessage(url);
    }
  }
  return (
    <div className="copy-guide">
      <button type="button" onClick={copy} aria-live="polite">
        {message === "Link copied" ? message : "Copy link"}
      </button>
      {message.startsWith("http") && (
        <input
          aria-label="Select and copy guide link"
          readOnly
          value={message}
          onFocus={(e) => e.target.select()}
          onClick={(e) => e.currentTarget.select()}
        />
      )}
    </div>
  );
}
