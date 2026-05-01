export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Solbit logo"
    >
      {/* Outer square */}
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        rx="6"
        stroke="#7c6af7"
        strokeWidth="1.5"
      />
      {/* Inner rotated square */}
      <rect
        x="7"
        y="7"
        width="14"
        height="14"
        rx="3"
        fill="#7c6af7"
        fillOpacity="0.15"
        stroke="#7c6af7"
        strokeWidth="1.5"
      />
      {/* Center dot */}
      <circle cx="14" cy="14" r="2.5" fill="#7c6af7" />
      {/* Corner connectors */}
      <line x1="7" y1="7" x2="3" y2="3" stroke="#7c6af7" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="21" y1="7" x2="25" y2="3" stroke="#7c6af7" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="7" y1="21" x2="3" y2="25" stroke="#7c6af7" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="21" y1="21" x2="25" y2="25" stroke="#7c6af7" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
