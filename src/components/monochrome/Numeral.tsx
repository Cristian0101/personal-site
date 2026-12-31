// Keeping the actual paths in the document lets each pen stroke use its own
// normalized length, including short strokes like the stem of the one.
const strokes: Record<string, string> = {
  "1": "M9 46 L73 3 V203",
  "2": "M3 59 C6 -18 124 -15 124 54 C124 91 96 107 3 203 H128",
  "4": "M128 139 H3 L96 3 H105 V203",
  "6": "M109 3 L21 104 A63 62 0 1 0 111 103 Q67 64 21 104",
  "8": "M66 94 C-6 94 -6 3 66 3 C138 3 138 94 66 94 C-18 94 -18 203 66 203 C150 203 150 94 66 94",
  "9": "M111 102 Q65 142 21 103 A63 62 0 1 1 111 102 L23 203",
};

export function Numeral({ age }: { age: string }) {
  const spacing = age.startsWith("1") ? 112 : age === "24" ? 137 : 154;
  return (
    <svg
      id="numeral"
      aria-hidden="true"
      viewBox="0 0 268 206"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {Array.from(age, (digit, i) => (
        <g key={i} transform={i === 0 ? undefined : "translate(" + spacing + " 0)"}>
          <path className="digit-guide" d={strokes[digit]} />
          <path className="digit-ink" d={strokes[digit]} pathLength="1" />
          <path className="digit-tip" d={strokes[digit]} pathLength="1" />
        </g>
      ))}
    </svg>
  );
}
