"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { markParticipantAsViewed, updateWishlist } from "@/actions/gameActions";
import { saveEventToHistory } from "@/lib/localHistory";
import NativeAdSlot from "@/components/NativeAdSlot";
import {
  Gift,
  Heart,
  Check,
  Calendar,
  Wallet,
  EyeOff,
  ArrowRight,
  Lock,
} from "lucide-react";

interface RevealCardProps {
  participantToken: string;
  participantName: string;
  groupName: string;
  budget: string | null;
  eventDate: string | null;
  initialHasViewed: boolean;
  initialWishlist: string | null;
  assignedToName: string;
  assignedToWishlist: string | null;
}

export default function RevealCard({
  participantToken,
  participantName,
  groupName,
  budget,
  eventDate,
  initialHasViewed,
  initialWishlist,
  assignedToName,
  assignedToWishlist,
}: RevealCardProps) {
  const [isRevealed, setIsRevealed] = useState(initialHasViewed);
  const [wishlist, setWishlist] = useState(initialWishlist || "");
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    saveEventToHistory({
      id: participantToken,
      role: "guest",
      groupName,
      participantName,
      url: "/revelar/" + participantToken,
    });
  }, [participantToken, groupName, participantName]);

  const handleReveal = async () => {
    setIsRevealed(true);

    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.55 },
      colors: ["#4F46E5", "#18181B", "#E4E4E7"],
    });

    if (!initialHasViewed) {
      await markParticipantAsViewed(participantToken);
    }
  };

  const handleSaveWishlist = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedSuccess(false);

    const res = await updateWishlist(participantToken, wishlist);
    setSaving(false);

    if (res.success) {
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    }
  };
  return (
    <div className="space-y-6">
      {/* Encabezado limpio */}
      <header className="text-center space-y-2">
        <span className="inline-block rounded-full border border-zinc-200/80 bg-white px-3 py-1 text-xs font-medium text-zinc-600 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          {groupName}
        </span>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
          Hola, {participantName}
        </h1>
        {(budget || eventDate) && (
          <div className="flex flex-wrap items-center justify-center gap-4 pt-1 text-xs tabular-nums text-zinc-500">
            {budget && (
              <span className="inline-flex items-center gap-1.5">
                <Wallet
                  className="h-3.5 w-3.5 text-zinc-400"
                  strokeWidth={1.75}
                />
                Presupuesto:{" "}
                <strong className="font-semibold text-zinc-800">
                  {budget}
                </strong>
              </span>
            )}
            {eventDate && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar
                  className="h-3.5 w-3.5 text-zinc-400"
                  strokeWidth={1.75}
                />
                Entrega:{" "}
                <strong className="font-semibold text-zinc-800">
                  {eventDate}
                </strong>
              </span>
            )}
          </div>
        )}
      </header>

      {/* Sobre digital sellado / Boleto revelado */}
      <section className="overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
        {!isRevealed ? (
          <button
            type="button"
            onClick={handleReveal}
            className="group relative flex w-full flex-col items-center justify-center px-6 py-14 text-center transition-colors hover:bg-zinc-50/70 active:bg-zinc-100/70 cursor-pointer"
          >
            {/* Línea decorativa superior tipo solapa de sobre */}
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-600/25 transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
              <Lock className="h-7 w-7" strokeWidth={1.75} />
            </div>

            <span className="text-[11px] font-semibold uppercase tracking-widest text-emerald-600">
              Sobre confidencial
            </span>

            <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-zinc-900">
              Toca para descubrir a quién le regalas
            </h2>

            <p className="mt-2 max-w-xs text-xs leading-relaxed text-zinc-500">
              Asegúrate de que nadie esté mirando tu pantalla antes de romper el
              sello.
            </p>

            <span className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 shadow-2xs group-hover:border-zinc-300 transition">
              Abrir sobre
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="p-6 sm:p-8 space-y-6"
          >
            {/* Barra superior de control */}
            <div className="flex items-center justify-between border-b border-zinc-100 pb-3.5">
              <div className="inline-flex items-center gap-2 text-xs text-zinc-500">
                <span>
                  De{" "}
                  <strong className="font-semibold text-zinc-800">
                    {participantName}
                  </strong>
                </span>
                <span className="text-zinc-300">→</span>
                <span>
                  Para{" "}
                  <strong className="font-semibold text-emerald-600">
                    {assignedToName}
                  </strong>
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsRevealed(false)}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 transition cursor-pointer"
              >
                <EyeOff className="h-3.5 w-3.5" strokeWidth={1.75} />
                Ocultar
              </button>
            </div>

            {/* Resultado protagonista */}
            <div className="rounded-2xl border border-zinc-200/80 bg-[#FAFAFA] px-6 py-9 text-center space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
                Debes entregarle tu regalo a
              </p>
              <p className="text-4xl font-bold tracking-tight text-zinc-900 wrap-break-words sm:text-5xl">
                {assignedToName}
              </p>
            </div>

            {/* Deseos de la persona asignada */}
            <div className="rounded-2xl border border-amber-200/70 bg-amber-50/50 p-4 sm:p-5 space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-900">
                <Gift
                  className="h-3.5 w-3.5 text-amber-600 shrink-0"
                  strokeWidth={2}
                />
                Lo que {assignedToName} quiere recibir
              </p>
              {assignedToWishlist ? (
                <p className="whitespace-pre-line text-sm text-zinc-700 leading-relaxed">
                  {assignedToWishlist}
                </p>
              ) : (
                <p className="text-xs italic text-zinc-500">
                  {assignedToName} aún no ha escrito ideas de regalo. Vuelve a
                  revisar más tarde.
                </p>
              )}
            </div>
          </motion.div>
        )}
      </section>

      {/* Formulario de deseos propios */}
      <form
        onSubmit={handleSaveWishlist}
        className="rounded-2xl border border-zinc-200/80 bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-3.5"
      >
        <div className="space-y-1">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold tracking-tight text-zinc-900">
            <Heart className="h-4 w-4 text-emerald-600" strokeWidth={1.75} />
            Tu lista de deseos
          </h2>
          <p className="text-xs text-zinc-500">
            Deja pistas anónimas para la persona a la que le tocó regalarte.
          </p>
        </div>

        <textarea
          rows={3}
          placeholder="Ej. Talla M en camisetas, café en grano, libros de diseño..."
          value={wishlist}
          onChange={(e) => setWishlist(e.target.value)}
          className="w-full rounded-xl border border-zinc-200 bg-zinc-50/40 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10 transition"
        />

        <div className="flex items-center justify-between pt-0.5">
          {savedSuccess ? (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
              <Check className="h-3.5 w-3.5" strokeWidth={2} />
              Guardado
            </span>
          ) : (
            <span />
          )}

          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-zinc-900 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800 active:scale-95 disabled:opacity-50 transition cursor-pointer"
          >
            {saving ? "Guardando..." : "Guardar ideas"}
          </button>
        </div>
      </form>

      {/* Espacio nativo para AdSense */}
      <NativeAdSlot />

      {/* Invitación viral minimalista */}
      <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-white p-5 text-center sm:flex-row sm:text-left shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-zinc-900">
            ¿Organizas otro intercambio?
          </p>
          <p className="text-xs text-zinc-500">
            Crea tu propia sala en segundos, gratis.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white 
hover:bg-emerald-700	
 active:scale-95 transition"
        >
          <span>Crear sorteo</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
