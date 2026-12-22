export function Numeral({ age }: { age: string }) {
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
      <defs>
        <path id="d1" d="M9 46 L73 3 V203" />
        <path id="d2" d="M3 59 C6 -18 124 -15 124 54 C124 91 96 107 3 203 H128" />
        <path id="d4" d="M105 203 V3 H96 L3 139 H128" />
        <path id="d6" d="M109 3 L21 104 A63 62 0 1 0 111 103 Q67 64 21 104" />
        <path
          id="d8"
          d="M66 94 C-6 94 -6 3 66 3 C138 3 138 94 66 94 C-18 94 -18 203 66 203 C150 203 150 94 66 94"
        />
        <path id="d9" d="M23 203 L111 102 A63 62 0 1 0 21 103 Q65 142 111 102" />
      </defs>
      {["16", "18", "19", "21", "24"].map((n) => (
        <g key={n} opacity={n === age ? 1 : 0}>
          <use href={"#d" + n[0]} />
          <use href={"#d" + n[1]} x={n[0] === "1" ? 112 : n === "24" ? 137 : 154} />
        </g>
      ))}
    </svg>
  );
}
