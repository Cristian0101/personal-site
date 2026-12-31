import Image from "next/image";

// Use the actual wordmark from the newsletter masthead. The artwork and
// its light effects share one coordinate system at every display size.
export function OriginLogo() {
  return (
    <span className="origin-logo">
      <span className="origin-sky">
        <Image src="/origin/banner.jpg" alt="Origin" width={1024} height={576} unoptimized />
        <svg viewBox="0 0 1024 576" aria-hidden="true" fill="none">
          <g className="origin-orbit">
            <circle cx="217" cy="258" r="3" fill="#c8edff" />
            <circle cx="746" cy="150" r="3" fill="#ffedbd" />
          </g>
          <g className="origin-rim" stroke="#fff1cc" strokeWidth="1.75" strokeLinecap="round">
            <path pathLength="1" d="M512 365 Q335 365 166 455" />
            <path pathLength="1" d="M512 365 Q689 365 858 455" />
          </g>
        </svg>
      </span>
    </span>
  );
}
