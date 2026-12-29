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
  Sparkles,
  Heart,
  Check,
  Calendar,
  Wallet,
  EyeOff,
  UserCheck,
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
      url: `/revelar/${participantToken}`,
    });
  }, [participantToken, groupName, participantName]);

  const handleReveal = async () => {
    setIsRevealed(true);

    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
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
      {/* Encabezado del evento */}
      <div className="text-center space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3.5 py-1 text-xs font-semibold text-rose-700">
          <Gift className="h-3.5 w-3.5" />
          {groupName}
        </span>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          ¡Hola, {participantName}!
        </h1>
        {(budget || eventDate) && (
          <div className="flex flex-wrap justify-center gap-4 pt-1 text-xs text-slate-600 sm:text-sm">
            {budget && (
              <span className="flex items-center gap-1">
                <Wallet className="h-4 w-4 text-rose-500" />
                Presupuesto: <strong>{budget}</strong>
              </span>
            )}
            {eventDate && (
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4 text-rose-500" />
                Fecha: <strong>{eventDate}</strong>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Tarjeta principal de revelación */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-md sm:p-8">
        {!isRevealed ? (
          <div className="flex flex-col items-center justify-center py-10 text-center space-y-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-rose-50 text-rose-600">
              <Gift className="h-10 w-10 animate-bounce" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-slate-900">
                Tu amigo secreto está listo
              </h2>
              <p className="max-w-xs text-sm text-slate-500">
                Asegúrate de que nadie esté mirando tu pantalla antes de abrir
                el sobre.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReveal}
              className="flex items-center gap-2 rounded-2xl bg-rose-600 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-rose-600/25 hover:bg-rose-700 transition cursor-pointer"
            >
              <Sparkles className="h-5 w-5" />
              Descubrir a quién le regalo
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="space-y-5"
          >
            {/* Barra superior */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <UserCheck className="h-3.5 w-3.5" />
                Tu amigo secreto
              </span>

              <button
                type="button"
                onClick={() => setIsRevealed(false)}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 transition cursor-pointer"
              >
                <EyeOff className="h-3.5 w-3.5" />
                Ocultar
              </button>
            </div>

            {/* Tarjeta principal de alto contraste */}
            {/* Tarjeta principal elegante y descansada */}
            <div className="rounded-2xl border border-rose-200/80 bg-rose-50/60 p-6 sm:p-8 text-center space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-3.5 py-1 text-xs font-medium text-slate-600 shadow-2xs">
                <span>
                  De:{" "}
                  <strong className="text-slate-800">{participantName}</strong>
                </span>
                <span className="text-rose-500">→</span>
                <span>
                  Para:{" "}
                  <strong className="text-rose-600">{assignedToName}</strong>
                </span>
              </div>

              <div className="space-y-1.5 pt-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-rose-600">
                  Te toca regalarle a
                </p>
                <p className="text-4xl font-black tracking-tight text-slate-900 wrap-break-words sm:text-6xl">
                  {assignedToName}
                </p>
              </div>
            </div>

            {/* Lista de deseos de la persona asignada */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 space-y-2">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-900">
                <Gift className="h-4 w-4 text-amber-600 shrink-0" />
                Ideas de regalo que quiere {assignedToName}:
              </p>
              {assignedToWishlist ? (
                <p className="whitespace-pre-line text-sm font-medium text-slate-800 leading-relaxed">
                  {assignedToWishlist}
                </p>
              ) : (
                <p className="text-sm italic text-amber-800/80">
                  {assignedToName} todavía no ha escrito qué quiere recibir.
                  ¡Vuelve a revisar más tarde!
                </p>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Formulario para que el participante escriba sus propios deseos */}
      <form
        onSubmit={handleSaveWishlist}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3"
      >
        <div className="flex items-center gap-2 text-base font-semibold text-slate-800">
          <Heart className="h-5 w-5 text-rose-500" />
          <h2>Tu lista de deseos (para quien te regale a ti)</h2>
        </div>
        <p className="text-xs text-slate-500">
          Escribe pistas anónimas sobre lo que te gustaría recibir (talla,
          colores, libros, cafés, etc.).
        </p>

        <textarea
          rows={3}
          placeholder="Ej. Talla M en camisetas, me encanta el café de especialidad, chocolates oscuros..."
          value={wishlist}
          onChange={(e) => setWishlist(e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
        />

        <div className="flex items-center justify-between">
          {savedSuccess ? (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
              <Check className="h-4 w-4" />
              ¡Guardado! Quien te regala ya puede verlo.
            </span>
          ) : (
            <span />
          )}

          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50 transition cursor-pointer"
          >
            {saving ? "Guardando..." : "Guardar mis ideas"}
          </button>
        </div>
      </form>

      {/* Espacio de anuncio nativo */}
      <NativeAdSlot />

      {/* Invitación viral para que el participante cree su propio sorteo */}
      <div className="rounded-2xl border border-rose-100 bg-linear-br from-rose-50 to-white p-5 text-center space-y-3">
        <p className="text-sm font-semibold text-slate-800">
          ¿Quieres organizar tu propio intercambio?
        </p>
        <p className="text-xs text-slate-500">
          Arma tu grupo con familia, amigos o en la oficina en menos de un
          minuto. Gratis y sin registros.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-rose-700 transition"
        >
          <Sparkles className="h-4 w-4" />
          Crear mi propio sorteo gratis
        </Link>
      </div>
    </div>
  );
}
