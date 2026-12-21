import type { ReactNode } from "react";

export function StoryFold({ preview, rest }: { preview: ReactNode; rest: ReactNode }) {
  return (
    <div className="story-fold">
      {preview}
      <details>
        <summary>Continue to read</summary>
        {rest}
      </details>
    </div>
  );
}
