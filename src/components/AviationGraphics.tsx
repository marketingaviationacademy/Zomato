/**
 * Minimal, precision technical aviation illustrations rendered as light grey vector graphics.
 * Intentionally restrained so the logo, headline, and two step cards remain the visual focus.
 */

export function HeadingFlightPath() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 36"
      fill="none"
      className="mx-auto h-7 w-64 sm:h-8 sm:w-80 pointer-events-none select-none"
    >
      <path
        d="M 16 26 Q 178 4 334 15"
        stroke="#CFD6DA"
        strokeWidth="1.25"
        strokeDasharray="4 4"
        strokeLinecap="round"
        className="animate-flight-path"
      />
      <circle cx="16" cy="26" r="2.2" fill="#E4291E" fillOpacity="0.65" />
      <g
        transform="translate(334 15) rotate(6)"
        className="animate-footer-in"
      >
        <path
          d="M 11 0 L -5 -4.2 L -2.8 0 L -5 4.2 Z"
          fill="#8E9BA2"
        />
        <path
          d="M -2.5 0 L -8 -1.8 L -7 0 L -8 1.8 Z"
          fill="#8E9BA2"
        />
      </g>
    </svg>
  );
}

export function SubtleAviationBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none z-0"
    >
      {/* Top-left subtle compass arc & degree ticks */}
      <svg
        viewBox="0 0 320 320"
        fill="none"
        className="absolute -top-24 -left-24 h-72 w-72 sm:h-96 sm:w-96 text-[#E4E8EB] animate-logo-in"
      >
        <circle cx="160" cy="160" r="118" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="160"
          cy="160"
          r="92"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="3 5"
        />
        <line x1="160" y1="30" x2="160" y2="52" stroke="currentColor" strokeWidth="1" />
        <line x1="290" y1="160" x2="268" y2="160" stroke="currentColor" strokeWidth="1" />
        <line x1="160" y1="290" x2="160" y2="268" stroke="currentColor" strokeWidth="1" />
        <line x1="30" y1="160" x2="52" y2="160" stroke="currentColor" strokeWidth="1" />
        <line
          x1="252"
          y1="68"
          x2="236"
          y2="84"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <line
          x1="252"
          y1="252"
          x2="236"
          y2="236"
          stroke="currentColor"
          strokeWidth="0.9"
        />
      </svg>

      {/* Bottom-right minimalist technical planform aircraft outline */}
      <svg
        viewBox="0 0 360 220"
        fill="none"
        className="hidden sm:block absolute -bottom-8 -right-10 h-44 w-72 lg:h-52 lg:w-84 text-[#E6EAEB] animate-logo-in"
      >
        <path
          d="M 28 178 C 110 140, 210 92, 332 42"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <g transform="translate(220 96) rotate(-25) scale(0.9)">
          <path
            d="M 0 -56 C 4 -56 6 -44 6 -28 L 6 12 L 58 26 L 58 32 L 6 24 L 6 44 L 22 52 L 22 56 L 0 51 L -22 56 L -22 52 L -6 44 L -6 24 L -58 32 L -58 26 L -6 12 L -6 -28 C -6 -44 -4 -56 0 -56 Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <line
            x1="0"
            y1="-62"
            x2="0"
            y2="60"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeDasharray="2 4"
          />
        </g>
        <circle cx="296" cy="57" r="18" stroke="currentColor" strokeWidth="0.75" />
        <circle cx="296" cy="57" r="3" stroke="currentColor" strokeWidth="0.8" />
      </svg>

      {/* Subtle top-right waypoint crosshair */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="hidden md:block absolute top-14 right-12 h-24 w-24 text-[#E7EBEE]"
      >
        <circle cx="60" cy="60" r="26" stroke="currentColor" strokeWidth="0.8" />
        <line x1="60" y1="22" x2="60" y2="34" stroke="currentColor" strokeWidth="0.8" />
        <line x1="60" y1="86" x2="60" y2="98" stroke="currentColor" strokeWidth="0.8" />
        <line x1="22" y1="60" x2="34" y2="60" stroke="currentColor" strokeWidth="0.8" />
        <line x1="86" y1="60" x2="98" y2="60" stroke="currentColor" strokeWidth="0.8" />
      </svg>
    </div>
  );
}
