export function SiteBackdrop() {
  return (
    <div aria-hidden="true" className="site-backdrop">
      <div className="site-backdrop-dots" />
      <svg
        className="site-backdrop-arcs"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* Sistem orbit kanan atas */}
        <g stroke="var(--line)" strokeWidth="1">
          <circle cx="1180" cy="140" r="150" opacity="0.75" />
          <circle cx="1180" cy="140" r="250" opacity="0.55" />
          <circle cx="1180" cy="140" r="360" opacity="0.35" />
        </g>
        <g className="orbit-spin orbit-spin-a" style={{ transformOrigin: "1180px 140px" }}>
          <circle
            cx="1180"
            cy="140"
            r="250"
            stroke="var(--strong)"
            strokeWidth="1"
            strokeDasharray="3 14"
            opacity="0.45"
          />
        </g>
        <g className="orbit-spin orbit-spin-b" style={{ transformOrigin: "1180px 140px" }}>
          <circle cx="1430" cy="140" r="4" fill="var(--card)" stroke="var(--strong)" strokeWidth="1.2" />
          <circle cx="1430" cy="140" r="9" stroke="var(--strong)" strokeWidth="1" opacity="0.35" />
        </g>
        <g className="orbit-spin orbit-spin-c" style={{ transformOrigin: "1180px 140px" }}>
          <circle cx="940" cy="140" r="3" fill="var(--strong)" opacity="0.7" />
        </g>

        {/* Sistem orbit kiri bawah */}
        <g stroke="var(--line)" strokeWidth="1">
          <circle cx="90" cy="860" r="190" opacity="0.7" />
          <circle cx="90" cy="860" r="300" opacity="0.45" />
          <circle cx="90" cy="860" r="420" opacity="0.28" />
        </g>
        <g className="orbit-spin orbit-spin-d" style={{ transformOrigin: "90px 860px" }}>
          <circle
            cx="90"
            cy="860"
            r="300"
            stroke="var(--strong)"
            strokeWidth="1"
            strokeDasharray="2 16"
            opacity="0.4"
          />
        </g>
        <g className="orbit-spin orbit-spin-e" style={{ transformOrigin: "90px 860px" }}>
          <circle cx="390" cy="860" r="3.5" fill="var(--card)" stroke="var(--strong)" strokeWidth="1.2" />
        </g>

        {/* Orbit transfer miring dan jalur lintasan */}
        <ellipse
          cx="720"
          cy="450"
          rx="520"
          ry="190"
          transform="rotate(-16 720 450)"
          stroke="var(--line)"
          strokeWidth="1"
          strokeDasharray="1 9"
          opacity="0.5"
        />
        <path
          d="M-60 640 L 1500 200"
          stroke="var(--strong)"
          strokeWidth="1"
          strokeDasharray="2 12"
          opacity="0.25"
        />
        <circle cx="520" cy="470" r="3" fill="var(--card)" stroke="var(--strong)" strokeWidth="1.2" />
        <circle cx="1010" cy="330" r="2.5" fill="var(--strong)" opacity="0.6" />
        <path d="M232 392h10M237 387v10" stroke="var(--strong)" strokeWidth="1" opacity="0.4" />
        <path d="M1080 560h10M1085 555v10" stroke="var(--strong)" strokeWidth="1" opacity="0.35" />
        <path d="M148 188h8M152 184v8" stroke="var(--strong)" strokeWidth="1" opacity="0.3" />
      </svg>
    </div>
  );
}

export function SectionGrid({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pattern-grid grid-fade-soft pointer-events-none absolute inset-0 ${className}`}
    />
  );
}

export function SectionDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="pattern-dots absolute inset-0 opacity-25" />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="var(--line)" strokeWidth="1">
          <circle cx="1200" cy="0" r="140" opacity="0.7" />
          <circle cx="1200" cy="0" r="220" opacity="0.45" />
          <circle cx="1200" cy="0" r="310" opacity="0.28" />
        </g>
        <g className="orbit-spin orbit-spin-a" style={{ transformOrigin: "1200px 0px" }}>
          <circle
            cx="1200"
            cy="0"
            r="220"
            stroke="var(--strong)"
            strokeWidth="1"
            strokeDasharray="3 14"
            opacity="0.4"
          />
        </g>
        <g className="orbit-spin orbit-spin-b" style={{ transformOrigin: "1200px 0px" }}>
          <circle cx="980" cy="0" r="3.5" fill="var(--card)" stroke="var(--strong)" strokeWidth="1.2" />
        </g>
        <g stroke="var(--line)" strokeWidth="1">
          <circle cx="0" cy="600" r="160" opacity="0.6" />
          <circle cx="0" cy="600" r="260" opacity="0.35" />
        </g>
        <ellipse
          cx="600"
          cy="300"
          rx="460"
          ry="150"
          transform="rotate(-12 600 300)"
          stroke="var(--line)"
          strokeWidth="1"
          strokeDasharray="1 9"
          opacity="0.45"
        />
        <path
          d="M-40 470 L 1240 150"
          stroke="var(--strong)"
          strokeWidth="1"
          strokeDasharray="2 12"
          opacity="0.22"
        />
        <circle cx="420" cy="330" r="3" fill="var(--card)" stroke="var(--strong)" strokeWidth="1.2" />
        <circle cx="900" cy="230" r="2.5" fill="var(--strong)" opacity="0.55" />
        <path d="M180 300h8M184 296v8" stroke="var(--strong)" strokeWidth="1" opacity="0.35" />
        <path d="M980 460h8M984 456v8" stroke="var(--strong)" strokeWidth="1" opacity="0.3" />
      </svg>
    </div>
  );
}
