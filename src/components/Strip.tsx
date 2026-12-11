const clients = [
  {
    name: "Nusantara",
    mark: <i className="size-2.5 bg-ink" />,
    className: "text-[11.5px] font-semibold uppercase tracking-[0.22em]",
  },
  {
    name: "KopiKita",
    mark: <i className="size-2.5 rounded-full border-2 border-ink" />,
    className: "text-[19px] font-bold lowercase tracking-[-0.045em]",
  },
  {
    name: "Bumi Sehat",
    mark: (
      <i
        className="size-2.5 bg-ink"
        style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }}
      />
    ),
    className: "text-[11.5px] font-bold uppercase tracking-[0.18em]",
  },
  {
    name: "Arunika",
    mark: <i className="h-2.5 w-4 rounded-full bg-ink" />,
    className: "text-[20px] font-medium tracking-[0.01em]",
  },
  {
    name: "PADMA",
    mark: (
      <span className="flex gap-0.5">
        <i className="size-2 bg-ink" />
        <i className="size-2 border border-ink" />
      </span>
    ),
    className: "font-mono text-[13px] font-semibold uppercase tracking-[0.2em]",
  },
  {
    name: "Selaras",
    mark: (
      <span className="grid size-2.5 place-items-center rounded-full border border-ink">
        <i className="size-1 rounded-full bg-ink" />
      </span>
    ),
    className: "text-[18px] font-light tracking-[0.02em]",
  },
  {
    name: "TUNAS",
    mark: (
      <span className="flex items-end gap-0.5">
        <i className="h-1.5 w-0.5 bg-ink" />
        <i className="h-2.5 w-0.5 bg-ink" />
        <i className="h-2 w-0.5 bg-ink" />
      </span>
    ),
    className: "font-mono text-[11.5px] font-semibold uppercase tracking-[0.24em]",
  },
  {
    name: "Karya",
    mark: <i className="size-2 rotate-45 bg-ink" />,
    className: "text-[17px] font-bold tracking-[-0.03em]",
  },
];

export function Strip() {
  return (
    <section aria-label="Klien yang mempercayai GrowTech" className="border-b border-line bg-card">
      <div className="container-x grid lg:grid-cols-[240px_1fr]">
        <div className="flex flex-col justify-center gap-1 border-b border-line py-4 lg:border-b-0 lg:border-r lg:py-0 lg:pr-8">
          <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.2em] text-faint">
            {"//"} Dipercaya oleh
          </span>
          <span className="text-[13px] font-semibold text-muted">Klien &amp; bisnis pilihan</span>
        </div>

        <div className="marquee relative flex items-center lg:border-l lg:border-line">
          <div className="marquee-track" aria-hidden="true">
            {[...clients, ...clients].map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="flex h-[86px] w-[190px] flex-none items-center justify-center gap-2.5 border-r border-line px-5 text-ink/70 transition-colors hover:bg-soft hover:text-ink sm:w-[236px]"
              >
                {client.mark}
                <span className={client.className}>{client.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
