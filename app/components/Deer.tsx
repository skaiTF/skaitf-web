"use client";

interface GlyphProps {
  size?: number;
  className?: string;
}

/* Deer head with antlers, front view. Used as the header logo. */
export function DeerMark({ size = 24, className }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden="true">
      <g fill="currentColor">
        <path d="M12 14 L20 14 L18.5 24 L16 28 L13.5 24 Z" />
        <path d="M12.5 15 L5.5 12.5 L10 17.5 Z" />
        <path d="M19.5 15 L26.5 12.5 L22 17.5 Z" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M13.5 13 C11.5 9 9.5 6.5 6 3" />
        <path d="M11.2 9.2 L5.5 8.2" />
        <path d="M9.4 6.8 L10 2" />
        <path d="M18.5 13 C20.5 9 22.5 6.5 26 3" />
        <path d="M20.8 9.2 L26.5 8.2" />
        <path d="M22.6 6.8 L22 2" />
      </g>
    </svg>
  );
}

/* Single antler. Used before section headings. */
export function Antler({ size = 22, className }: GlyphProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 22 C5 14 9 8 18 3" />
      <path d="M6.5 15 L1.5 12" />
      <path d="M9 10.5 L7.5 3.5" />
      <path d="M13 6.5 L20 8.5" />
    </svg>
  );
}
