import React from "react";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const VIDEO = {
  width: 1920,
  height: 1080,
  fps: 30,
  duration: 720,
} as const;

const COLORS = {
  bg: "#040604",
  card: "#0b120a",
  line: "#1e2a1b",
  fg: "#f1f6ee",
  muted: "#a3b09d",
  faint: "#6f7d69",
  accent: "#9be38b",
  accent2: "#7bd469",
  accentDark: "#063b00",
  accentMid: "#0a4f00",
  soft: "#0b2407",
  ink: "#f4fbf1",
} as const;

const SANS = '"Inter", "Helvetica Neue", Arial, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, "SFMono-Regular", monospace';

function ease(frame: number, start: number, duration: number): number {
  return interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
}

function useEnter(delay = 0, duration = 26, distance = 36) {
  const frame = useCurrentFrame();
  const progress = ease(frame, delay, duration);
  return {
    opacity: progress,
    transform: `translateY(${(1 - progress) * distance}px)`,
  } satisfies React.CSSProperties;
}

function LogoMark({ size = 140 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.28,
        background: `linear-gradient(145deg, ${COLORS.accentMid}, ${COLORS.accentDark})`,
        border: "1px solid rgba(255,255,255,0.18)",
        boxShadow: `0 40px 120px -40px ${COLORS.accentDark}`,
        display: "grid",
        placeItems: "center",
      }}
    >
      <span
        style={{
          fontFamily: SANS,
          fontWeight: 900,
          fontSize: size * 0.5,
          lineHeight: 1,
          color: COLORS.ink,
        }}
      >
        G
      </span>
    </div>
  );
}

function Backdrop() {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 70) * 50;
  const drift2 = Math.cos(frame / 90) * 60;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(rgba(52,211,153,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,0.07) 1px, transparent 1px)`,
          backgroundSize: "96px 96px",
          maskImage: "radial-gradient(ellipse at 50% 45%, black 25%, transparent 72%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 45%, black 25%, transparent 72%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 980,
          height: 980,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.accent}2e, transparent 64%)`,
          top: -420 + drift,
          left: -320 + drift,
          filter: "blur(30px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 820,
          height: 820,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.accentMid}55, transparent 66%)`,
          bottom: -380 + drift2,
          right: -260 - drift2,
          filter: "blur(30px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center, transparent 42%, #000 100%)",
          opacity: 0.65,
        }}
      />
    </AbsoluteFill>
  );
}

function Progress() {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const width = (frame / durationInFrames) * 100;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        bottom: 0,
        height: 5,
        width: `${width}%`,
        background: `linear-gradient(90deg, ${COLORS.accentDark}, ${COLORS.accent})`,
      }}
    />
  );
}

function Intro() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logo = spring({ frame, fps, config: { damping: 13, stiffness: 90, mass: 0.8 } });
  const title = useEnter(12, 30, 28);
  const tagline = useEnter(24, 30, 22);
  const line = ease(frame, 34, 26);
  const exit = interpolate(frame, [98, 120], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ alignItems: "center", justifyContent: "center", opacity: exit }}
    >
      <div style={{ transform: `scale(${0.72 + logo * 0.28})`, opacity: logo }}>
        <LogoMark />
      </div>

      <div
        style={{
          ...title,
          marginTop: 42,
          fontFamily: SANS,
          fontSize: 116,
          fontWeight: 800,
          letterSpacing: "-0.055em",
          color: COLORS.fg,
          lineHeight: 1,
        }}
      >
        GrowTech<span style={{ color: COLORS.accent }}>.</span>
      </div>

      <div
        style={{
          ...tagline,
          marginTop: 22,
          fontFamily: MONO,
          fontSize: 21,
          fontWeight: 600,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: COLORS.muted,
        }}
      >
        Studio Digital untuk Bisnis yang Tumbuh
      </div>

      <div
        style={{
          marginTop: 44,
          width: 560 * line,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${COLORS.accent}, transparent)`,
        }}
      />
    </AbsoluteFill>
  );
}

function WordReveal({
  words,
  start,
  stagger = 3,
  accentIndex = -1,
  style,
}: {
  words: string[];
  start: number;
  stagger?: number;
  accentIndex?: number;
  style: React.CSSProperties;
}) {
  const frame = useCurrentFrame();

  return (
    <div style={style}>
      {words.map((word, index) => {
        const progress = ease(frame, start + index * stagger, 20);
        return (
          <span
            key={`${word}-${index}`}
            style={{
              display: "inline-block",
              marginRight: "0.24em",
              opacity: progress,
              transform: `translateY(${(1 - progress) * 30}px)`,
              color: index === accentIndex ? COLORS.accent : undefined,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
}

function Statement() {
  const frame = useCurrentFrame();
  const exit = interpolate(frame, [180, 200], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eyebrow = useEnter(0, 20, 16);
  const sub = useEnter(44, 26, 22);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: "0 180px",
        opacity: exit,
      }}
    >
      <div
        style={{
          ...eyebrow,
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          fontFamily: MONO,
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: COLORS.accent,
        }}
      >
        <span style={{ width: 34, height: 2, background: COLORS.accent }} />
        Company Profile 2026
      </div>

      <WordReveal
        words={"Kami membangun pengalaman".split(" ")}
        start={8}
        style={{
          marginTop: 34,
          fontFamily: SANS,
          fontSize: 92,
          fontWeight: 800,
          letterSpacing: "-0.05em",
          lineHeight: 1.06,
          color: COLORS.fg,
          maxWidth: 1500,
        }}
      />
      <WordReveal
        words={"digital yang membuat bisnis tumbuh.".split(" ")}
        start={18}
        accentIndex={4}
        style={{
          fontFamily: SANS,
          fontSize: 92,
          fontWeight: 800,
          letterSpacing: "-0.05em",
          lineHeight: 1.06,
          color: COLORS.fg,
          maxWidth: 1500,
        }}
      />

      <div
        style={{
          ...sub,
          marginTop: 38,
          maxWidth: 820,
          fontFamily: SANS,
          fontSize: 25,
          lineHeight: 1.6,
          color: COLORS.muted,
        }}
      >
        Strategi, desain, pengembangan, dan video dalam satu tim yang menjaga
        standar dari ide sampai rilis.
      </div>
    </AbsoluteFill>
  );
}

const SERVICES = [
  {
    number: "01",
    title: "Website",
    description: "Company profile, toko online, dan dashboard yang cepat serta siap SEO.",
    tags: ["Next.js", "CMS", "SEO"],
  },
  {
    number: "02",
    title: "Aplikasi Mobile",
    description: "Android dan iOS dengan alur jelas, terhubung ke API dan database Anda.",
    tags: ["Android", "iOS", "API"],
  },
  {
    number: "03",
    title: "Cloud & Infrastruktur",
    description: "Hosting, domain, backup, dan monitoring yang dijaga tanpa downtime.",
    tags: ["VPS", "CI/CD", "Backup"],
  },
  {
    number: "04",
    title: "Video Company Profile",
    description: "Naskah, storyboard, produksi, dan motion graphics untuk pitch dan sosial.",
    tags: ["Video", "Motion", "Story"],
  },
] as const;

function ServiceCard({
  index,
  item,
}: {
  index: number;
  item: (typeof SERVICES)[number];
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: Math.max(0, frame - 16 - index * 7),
    fps,
    config: { damping: 16, stiffness: 110, mass: 0.9 },
  });
  const accent = index === 3;

  return (
    <div
      style={{
        opacity: progress,
        transform: `translateY(${(1 - progress) * 54}px) scale(${0.97 + progress * 0.03})`,
        border: `1px solid ${accent ? COLORS.accent2 : COLORS.line}`,
        borderRadius: 26,
        background: accent
          ? `linear-gradient(150deg, ${COLORS.soft}, ${COLORS.card})`
          : COLORS.card,
        padding: "34px 36px",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${COLORS.accent}88, transparent)`,
        }}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: MONO,
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "0.16em",
          color: accent ? COLORS.accent : COLORS.faint,
        }}
      >
        <span>{item.number}</span>
        {accent && (
          <span
            style={{
              borderRadius: 999,
              border: `1px solid ${COLORS.accent2}`,
              padding: "4px 12px",
              fontSize: 12,
              letterSpacing: "0.14em",
              color: COLORS.accent,
            }}
          >
            BARU
          </span>
        )}
      </div>
      <div
        style={{
          marginTop: 26,
          fontFamily: SANS,
          fontSize: 42,
          fontWeight: 750,
          letterSpacing: "-0.04em",
          color: COLORS.fg,
        }}
      >
        {item.title}
      </div>
      <div
        style={{
          marginTop: 14,
          fontFamily: SANS,
          fontSize: 21,
          lineHeight: 1.55,
          color: COLORS.muted,
          maxWidth: 560,
        }}
      >
        {item.description}
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 26 }}>
        {item.tags.map((tag) => (
          <span
            key={tag}
            style={{
              borderRadius: 999,
              border: `1px solid ${COLORS.line}`,
              background: "rgba(255,255,255,0.03)",
              padding: "5px 13px",
              fontFamily: MONO,
              fontSize: 13,
              color: COLORS.muted,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function ServicesScene() {
  const frame = useCurrentFrame();
  const exit = interpolate(frame, [180, 200], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heading = useEnter(0, 24, 24);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: "0 150px",
        opacity: exit,
      }}
    >
      <div style={{ ...heading, display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: COLORS.accent,
            }}
          >
            // Kapabilitas
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: SANS,
              fontSize: 62,
              fontWeight: 800,
              letterSpacing: "-0.045em",
              color: COLORS.fg,
            }}
          >
            Satu tim, seluruh kebutuhan digital.
          </div>
        </div>
        <div
          style={{
            fontFamily: MONO,
            fontSize: 15,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: COLORS.faint,
          }}
        >
          04 layanan
        </div>
      </div>

      <div
        style={{
          marginTop: 44,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 22,
        }}
      >
        {SERVICES.map((item, index) => (
          <ServiceCard key={item.number} index={index} item={item} />
        ))}
      </div>
    </AbsoluteFill>
  );
}

const STATS = [
  { value: 40, suffix: "+", label: "Proyek dirilis" },
  { value: 12, suffix: "", label: "Industri ditangani" },
  { value: 4.9, suffix: "/5", label: "Kepuasan klien", decimals: 1 },
] as const;

function Stat({
  index,
  item,
}: {
  index: number;
  item: (typeof STATS)[number];
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - index * 6),
    fps,
    config: { damping: 15, stiffness: 100 },
  });
  const decimals = "decimals" in item ? item.decimals : 0;
  const value = interpolate(frame, [8, 52], [0, item.value], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        opacity: enter,
        transform: `translateY(${(1 - enter) * 40}px)`,
        borderLeft: `1px solid ${COLORS.line}`,
        paddingLeft: 36,
      }}
    >
      <div
        style={{
          fontFamily: SANS,
          fontSize: 112,
          fontWeight: 800,
          letterSpacing: "-0.06em",
          lineHeight: 1,
          color: COLORS.fg,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value.toFixed(decimals)}
        <span style={{ color: COLORS.accent, fontSize: 64 }}>{item.suffix}</span>
      </div>
      <div
        style={{
          marginTop: 16,
          fontFamily: MONO,
          fontSize: 16,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: COLORS.muted,
        }}
      >
        {item.label}
      </div>
    </div>
  );
}

function StatsScene() {
  const frame = useCurrentFrame();
  const exit = interpolate(frame, [82, 100], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heading = useEnter(0, 20, 20);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: "0 180px",
        opacity: exit,
      }}
    >
      <div
        style={{
          ...heading,
          fontFamily: MONO,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: COLORS.accent,
        }}
      >
        // Dampak
      </div>
      <div
        style={{
          marginTop: 12,
          marginBottom: 54,
          fontFamily: SANS,
          fontSize: 54,
          fontWeight: 800,
          letterSpacing: "-0.04em",
          color: COLORS.fg,
        }}
      >
        Angka yang kami jaga.
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
        }}
      >
        {STATS.map((item, index) => (
          <Stat key={item.label} index={index} item={item} />
        ))}
      </div>
    </AbsoluteFill>
  );
}

function Outro() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mark = spring({ frame, fps, config: { damping: 14, stiffness: 90 } });
  const title = useEnter(10, 26, 26);
  const sub = useEnter(20, 26, 20);
  const cta = useEnter(32, 26, 18);

  return (
    <AbsoluteFill
      style={{ alignItems: "center", justifyContent: "center", textAlign: "center" }}
    >
      <div style={{ transform: `scale(${0.7 + mark * 0.3})`, opacity: mark }}>
        <LogoMark size={112} />
      </div>
      <div
        style={{
          ...title,
          marginTop: 36,
          fontFamily: SANS,
          fontSize: 88,
          fontWeight: 800,
          letterSpacing: "-0.05em",
          color: COLORS.fg,
        }}
      >
        Mari mulai proyek Anda.
      </div>
      <div
        style={{
          ...sub,
          marginTop: 18,
          fontFamily: SANS,
          fontSize: 25,
          color: COLORS.muted,
        }}
      >
        Konsultasi awal gratis. Kami balas dengan langkah dan estimasi yang jelas.
      </div>
      <div
        style={{
          ...cta,
          marginTop: 38,
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          borderRadius: 999,
          background: COLORS.accentDark,
          border: `1px solid ${COLORS.accent2}`,
          color: COLORS.fg,
          padding: "20px 40px",
          fontFamily: MONO,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          boxShadow: `0 30px 80px -30px ${COLORS.accent}`,
        }}
      >
        growtech.id
        <span style={{ fontSize: 24 }}>→</span>
      </div>
      <div
        style={{
          marginTop: 26,
          fontFamily: MONO,
          fontSize: 15,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: COLORS.faint,
        }}
      >
        Website · Aplikasi · Cloud · Video
      </div>
    </AbsoluteFill>
  );
}

export const CompanyProfile: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, fontFamily: SANS }}>
      <Backdrop />
      <Sequence durationInFrames={120}>
        <Intro />
      </Sequence>
      <Sequence from={120} durationInFrames={200}>
        <Statement />
      </Sequence>
      <Sequence from={320} durationInFrames={200}>
        <ServicesScene />
      </Sequence>
      <Sequence from={520} durationInFrames={100}>
        <StatsScene />
      </Sequence>
      <Sequence from={620} durationInFrames={100}>
        <Outro />
      </Sequence>
      <Progress />
    </AbsoluteFill>
  );
};
