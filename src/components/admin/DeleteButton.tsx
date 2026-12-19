"use client";

type Props = {
  action: (formData: FormData) => Promise<void>;
  id: number;
  label?: string;
};

export function DeleteButton({ action, id, label = "Hapus" }: Props) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!confirm("Hapus data ini? Tindakan ini tidak bisa dibatalkan.")) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="admin-btn admin-btn-danger">
        {label}
      </button>
    </form>
  );
}
