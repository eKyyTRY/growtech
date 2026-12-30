import { CareerForm } from "@/components/admin/CareerForm";

export default function NewCareerPage() {
  return (
    <div>
      <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Lowongan baru</h1>
      <p className="mt-1 text-[13.5px] text-muted">Lowongan yang dibuka tampil di halaman /karir.</p>
      <div className="mt-6">
        <CareerForm />
      </div>
    </div>
  );
}
