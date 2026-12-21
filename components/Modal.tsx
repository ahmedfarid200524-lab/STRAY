"use client";

import { useEffect, type ReactNode } from "react";
import { FiX } from "react-icons/fi";

export function Modal({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#333] bg-black text-white">
        <div className="flex items-center justify-between p-4">
          <h2 className="text-xl">{title}</h2>
          <button aria-label="Close" onClick={onClose} className="rounded p-1 hover:bg-white/10"><FiX size={20} /></button>
        </div>
        <div className="p-4 pt-0">{children}</div>
      </div>
    </div>
  );
}
