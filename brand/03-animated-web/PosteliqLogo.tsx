import React, { useId } from "react";

export const PosteliqLogo: React.FC<{
  mode?: "dark" | "light";
  size?: number;
  showWordmark?: boolean;
}> = ({ mode = "dark", size = 120, showWordmark = true }) => {
  const id = useId().replace(/:/g, "");
  const textColor = mode === "dark" ? "#FAFAFA" : "#111827";

  return (
    <svg
      width={size}
      height={Math.round(size * (showWordmark ? 1.06 : 1.12))}
      viewBox={showWordmark ? "0 0 180 190" : "0 0 100 112"}
      fill="none"
      role="img"
      aria-label="Posteliq"
    >
      <style>{`
        .posteliq-shine-${id} { animation: posteliqShine-${id} 4.2s cubic-bezier(0.77,0,0.175,1) infinite; opacity: 0; }
        @keyframes posteliqShine-${id} {
          0%,18% { opacity:0 }
          32% { opacity:.22 }
          48%,100% { opacity:0 }
        }
        @media (prefers-reduced-motion: reduce) {
          .posteliq-shine-${id} { animation:none; opacity:0 }
        }
      `}</style>
      <defs>
        <clipPath id={`envelope-${id}`}><path d="M20 21A5 5 0 0 1 25 16H61A22.5 22.5 0 0 1 83.5 38.5 22.5 22.5 0 0 1 61 61H25A5 5 0 0 1 20 56V21Z" /></clipPath>
        <clipPath id={`red-${id}`}><path d="M20 16 50 42 84 16v46H20V16Zm11 44h15v34c0 6-5 10-13 10-1.5 0-2-.9-2-3V60Z" /></clipPath>
        <linearGradient id={`paper-${id}`} x1="20" y1="16" x2="84" y2="104" gradientUnits="userSpaceOnUse"><stop stopColor="#FAFAFA"/><stop offset="1" stopColor="#E5E7EB"/></linearGradient>
        <linearGradient id={`redBody-${id}`} x1="22" y1="60" x2="83" y2="24" gradientUnits="userSpaceOnUse"><stop stopColor="#EF4444"/><stop offset=".58" stopColor="#DC2626"/><stop offset="1" stopColor="#991B1B"/></linearGradient>
        <linearGradient id={`redStem-${id}`} x1="36" y1="70" x2="36" y2="103" gradientUnits="userSpaceOnUse"><stop stopColor="#B91C1C"/><stop offset="1" stopColor="#DC2626"/></linearGradient>
        <linearGradient id={`shine-${id}`}><stop stopColor="#FFF" stopOpacity="0"/><stop offset=".5" stopColor="#FFF"/><stop offset="1" stopColor="#FFF" stopOpacity="0"/></linearGradient>
      </defs>
      <g transform={showWordmark ? "translate(40 4)" : undefined}>
        <path d="M31 60h15v34c0 6-5 10-13 10-1.5 0-2-.9-2-3V60Z" fill={`url(#redStem-${id})`} />
        <g clipPath={`url(#envelope-${id})`}>
          <path d="M20 16 50 42 84 16v46H20V16Z" fill={`url(#redBody-${id})`} />
          <path d="M20 16h64L54 41c-2.5 2-5.5 2-8 0L20 16Z" fill={`url(#paper-${id})`} />
          <path d="M20 16 46 41c2.5 2 5.5 2 8 0l30-25" stroke="#CBD5E1" strokeWidth="1" />
          <path d="M20 16 50 41 20 62Z" fill={`url(#paper-${id})`} />
        </g>
        <path d="M20 21a5 5 0 0 1 5-5h36a22.5 22.5 0 0 1 22.5 22.5" stroke="#D1D5DB" strokeWidth=".8" />
        <path d="M83.5 38c0 16-10.5 26-27.5 26H45c-9 0-14 5-14 14v25.5c-3.5-3-5-8-5-16 0-20.5 9-33.5 23-33.5h9c12 0 20-6 24-19 1-2 1.5 0 1.5 3Z" fill={`url(#paper-${id})`} stroke="#D1D5DB" strokeWidth=".8" />
        <g clipPath={`url(#red-${id})`}><g className={`posteliq-shine-${id}`}><rect x="44" y="14" width="12" height="54" transform="skewX(-16)" fill={`url(#shine-${id})`} /></g></g>
      </g>
      {showWordmark && <text x="90" y="153" textAnchor="middle" fontFamily="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" fontSize="30" fontWeight="650" letterSpacing="-.7" fill={textColor}>Posteliq</text>}
    </svg>
  );
};
