"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, KeyRound } from "lucide-react";

export default function JoinWithCode() {
  const router = useRouter();
  const [input, setInput] = useState("");

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    // Permite pegar tanto el enlace completo de WhatsApp como solo el token
    if (trimmed.includes("/revelar/")) {
      const token = trimmed.split("/revelar/")[1]?.split(/[?#]/)[0];
      if (token) router.push(`/revelar/${token}`);
      return;
    }

    if (trimmed.includes("/sala/")) {
      const token = trimmed.split("/sala/")[1]?.split(/[?#]/)[0];
      if (token) router.push(`/sala/${token}`);
      return;
    }

    router.push(`/revelar/${trimmed}`);
  };

  return (
    <form
      onSubmit={handleJoin}
      className="flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-white p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.02)] focus-within:border-zinc-400 transition-colors"
    >
      <div className="flex flex-1 items-center gap-2 pl-2.5">
        <KeyRound
          className="h-4 w-4 shrink-0 text-zinc-400"
          strokeWidth={1.75}
        />
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="¿Ya tienes enlace o código? Pégalo aquí..."
          className="w-full bg-transparent py-1.5 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none sm:text-sm"
        />
      </div>
      <button
        type="submit"
        disabled={!input.trim()}
        aria-label="Entrar"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-white hover:bg-zinc-800 active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition cursor-pointer"
      >
        <ArrowRight className="h-4 w-4" strokeWidth={2} />
      </button>
    </form>
  );
}
