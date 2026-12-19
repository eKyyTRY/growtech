import { ServiceForm } from "@/components/admin/ServiceForm";

export default function NewServicePage() {
  return (
    <div>
      <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Layanan baru</h1>
      <p className="mt-1 text-[13.5px] text-muted">
        Layanan tampil di beranda dan halaman /layanan.
      </p>
      <div className="mt-6">
        <ServiceForm />
      </div>
    </div>
  );
}
