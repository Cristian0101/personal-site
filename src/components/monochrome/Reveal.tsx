import type { ReactNode } from "react";

// Render readable HTML even before hydration. PageTransition runs the reveal once in view.
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className={className} data-reveal={delay}>
      {children}
    </div>
  );
}
