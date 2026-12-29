import Link from "next/link";
import { Icon } from "./Icon";

const steps = [
  {
    title: "Discovery",
    text: "Kami tanyakan target, pengguna, dan fitur yang paling penting. Setelah itu ruang lingkup disepakati bersama.",
  },
  {
    title: "Desain",
    text: "Kami buat wireframe dan tampilan akhir. Anda meninjau dan memberi revisi sebelum kode ditulis.",
  },
  {
    title: "Pengembangan",
    text: "Pengerjaan bertahap dengan demo berkala. Setiap rilis internal diuji sebelum ditunjukkan ke Anda.",
  },
  {
    title: "Rilis & Rawat",
    text: "Kami bantu peluncuran dan pelatihan tim. Setelah itu ada pemeliharaan dan perbaikan bila perlu.",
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
              <h2 className="mt-3 text-[clamp(30px,3.9vw,48px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-balance">
                Empat tahap, dari diskusi awal sampai rilis.
              </h2>
              <p className="mt-4 max-w-[54ch] text-[16.5px] leading-[1.75] text-muted">
                Anda bisa melihat progres di tiap tahap dan memberi masukan sebelum lanjut.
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

        <ol className="grid gap-8 border-t border-line pt-8 lg:grid-cols-4 lg:gap-10">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col" data-reveal={index}>
              <span className="text-[14px] font-semibold text-accent">
                {index + 1}
              </span>
              <h3 className="mt-2 text-[20px] font-bold tracking-[-0.025em]">{step.title}</h3>
              <p className="mt-2.5 max-w-[40ch] text-[14.5px] leading-[1.7] text-muted">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
