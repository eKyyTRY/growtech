"use client";

import { useState } from "react";

type Props = {
  action: (formData: FormData) => Promise<void>;
  id: number;
  label?: string;
};

export function DeleteButton({ action, id, label = "Hapus" }: Props) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button
        type="button"
        className="admin-btn admin-btn-danger"
        onClick={() => setConfirming(true)}
      >
        {label}
      </button>
    );
  }

  return (
    <form action={action} className="flex items-center gap-1.5">
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="admin-btn admin-btn-danger">
        Yakin hapus?
      </button>
      <button
        type="button"
        className="admin-btn admin-btn-ghost"
        onClick={() => setConfirming(false)}
      >
        Batal
      </button>
    </form>
  );
}
