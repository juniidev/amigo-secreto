"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { deleteSecretSantaGroup } from "@/actions/gameActions";
import { saveEventToHistory, removeEventFromHistory } from "@/lib/localHistory";
import { Plus, Trash2, Link2, Check } from "lucide-react";

interface AdminRoomControlsProps {
  adminToken: string;
  groupName: string;
}

export default function AdminRoomControls({
  adminToken,
  groupName,
}: AdminRoomControlsProps) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);
  const [copiedAdmin, setCopiedAdmin] = useState(false);

  useEffect(() => {
    saveEventToHistory({
      id: adminToken,
      role: "admin",
      groupName,
      url: "/sala/" + adminToken,
    });
  }, [adminToken, groupName]);

  const handleCopyAdminLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopiedAdmin(true);
    setTimeout(() => setCopiedAdmin(false), 2000);
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "¿Seguro que quieres eliminar esta sala? Todos los enlaces de los participantes dejarán de funcionar.",
    );
    if (!confirmed) return;

    setDeleting(true);
    const res = await deleteSecretSantaGroup(adminToken);

    if (res.success) {
      removeEventFromHistory(adminToken);
      router.push("/");
    } else {
      alert(res.error || "Error al eliminar");
      setDeleting(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/80 bg-white px-3 py-2 text-xs font-medium text-zinc-700 shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:bg-zinc-50 hover:text-zinc-900 active:scale-[0.98] transition"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
          Nueva sala
        </Link>

        <button
          type="button"
          onClick={handleCopyAdminLink}
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/80 bg-white px-3 py-2 text-xs font-medium text-zinc-700 shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:bg-zinc-50 hover:text-zinc-900 active:scale-[0.98] transition cursor-pointer"
        >
          {copiedAdmin ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={2} />
              <span className="text-emerald-700">Enlace de sala copiado</span>
            </>
          ) : (
            <>
              <Link2 className="h-3.5 w-3.5 text-zinc-400" strokeWidth={1.75} />
              <span>Copiar enlace de control</span>
            </>
          )}
        </button>
      </div>

      <button
        type="button"
        onClick={handleDelete}
        disabled={deleting}
        className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium text-zinc-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50 transition cursor-pointer"
      >
        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
        <span>{deleting ? "Eliminando..." : "Eliminar"}</span>
      </button>
    </div>
  );
}
