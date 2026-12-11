import { CountUp } from "./CountUp";

const stats = [
  { value: 50, suffix: "+", label: "Proyek diluncurkan" },
  { value: 98, suffix: "%", label: "Klien puas & kembali" },
  { value: 8, suffix: "+", label: "Tahun pengalaman" },
  { value: 24, suffix: "/7", label: "Dukungan teknis" },
];

export function Stats() {
  return (
    <section aria-label="Angka GrowTech" className="border-b border-line">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-surface px-5 py-7 md:px-7 md:py-8">
              <b className="block text-[clamp(24px,2.8vw,34px)] font-extrabold leading-none tracking-[-0.045em]">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </b>
              <span className="mt-2 block font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-muted">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
