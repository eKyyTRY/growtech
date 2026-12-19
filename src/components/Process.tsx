import Link from "next/link";
import { Icon } from "./Icon";

const steps = [
  {
    label: "Tahap 1",
    title: "Discovery",
    text: "Kami memahami target, pengguna, dan prioritas fitur, lalu menyepakati ruang lingkup.",
    width: "25%",
  },
  {
    label: "Tahap 2",
    title: "Desain",
    text: "Wireframe dan tampilan akhir Anda tinjau dan revisi sebelum kode ditulis.",
    width: "50%",
  },
  {
    label: "Tahap 3",
    title: "Pengembangan",
    text: "Pengerjaan bertahap dengan demo berkala dan pengujian di setiap rilis internal.",
    width: "75%",
  },
  {
    label: "Tahap 4",
    title: "Rilis & Rawat",
    text: "Peluncuran, pelatihan tim Anda, lalu pemeliharaan dan peningkatan berkelanjutan.",
    width: "100%",
  },
];

export function Process({ showIntro = true }: { showIntro?: boolean }) {
  return (
    <section id="proses" className="section-y relative overflow-hidden">
      <div className="container-x">
        {showIntro && (
          <div className="mb-12 grid items-end gap-8 lg:grid-cols-[1fr_auto]" data-reveal="0" data-reveal-dir="left">
            <div className="max-w-[640px]">
              <p className="eyebrow">Proses Kerja</p>
              <h2 className="mt-4 text-[clamp(30px,3.9vw,48px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-balance">
                Empat tahap dari ide sampai rilis.
              </h2>
              <p className="mt-4 max-w-[54ch] text-[16.5px] leading-[1.75] text-muted">
                Anda melihat progres di setiap tahap, jadi tidak ada kejutan di akhir.
              </p>
            </div>
            <Link href="/proses" className="link-arrow group">
              Detail proses
              <span className="arrow-dot">
                <Icon name="arrow" size={15} />
              </span>
            </Link>
          </div>
        )}

        <ol className="relative mt-2 grid gap-10 lg:grid-cols-4 lg:gap-7">
          <span
            aria-hidden="true"
            className="absolute left-6 right-[22%] top-6 hidden h-px bg-[linear-gradient(90deg,var(--fg),var(--faint))] opacity-25 lg:block"
          />

          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative flex flex-col lg:pt-0"
              data-reveal={index}
            >
              <div className="flex items-center gap-4 lg:block">
                <span className="relative z-10 grid size-12 flex-none place-items-center rounded-2xl border border-line bg-card font-mono text-[12px] font-semibold tracking-[0.04em]">
                  <span className="grad-text">0{index + 1}</span>
                </span>
                <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-faint lg:hidden">
                  {step.label}
                </span>
              </div>

              <p className="mt-5 hidden font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-faint lg:block">
                {step.label}
              </p>
              <h3 className="mt-2 text-[21px] font-bold tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-2.5 max-w-[40ch] text-[14.5px] leading-[1.7] text-muted">
                {step.text}
              </p>

              <div className="mt-auto pt-6">
                <div className="h-1 overflow-hidden rounded-full bg-line">
                  <span
                    className="process-bar block h-full rounded-full bg-[linear-gradient(90deg,var(--fg),var(--muted))]"
                    style={{ width: step.width, transitionDelay: `${index * 90 + 240}ms` }}
                  />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
