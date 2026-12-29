"use client";

import { useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";

export default function FooterCopyright() {
  const [taps, setTaps] = useState(0);
  const [unlocked, setUnlocked] = useState(false);

  const handleTap = () => {
    const next = taps + 1;
    setTaps(next);

    if (next >= 5) {
      setUnlocked(true);
      setTaps(0);
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.92 },
        colors: ["#D95D39", "#18181B", "#E4E4E7"],
      });
      setTimeout(() => setUnlocked(false), 4000);
    }
  };

  return (
    <footer className="mx-auto w-full max-w-lg border-t border-zinc-200/70 px-4 py-8 text-center text-xs text-zinc-400 select-none space-y-3">
      <nav
        aria-label="Enlaces legales"
        className="flex flex-wrap items-center justify-center gap-4 text-zinc-500"
      >
        <Link href="/acerca" className="hover:text-zinc-900 transition-colors">
          Acerca de
        </Link>
        <span className="text-zinc-300">/</span>
        <Link
          href="/privacidad"
          className="hover:text-zinc-900 transition-colors"
        >
          Privacidad
        </Link>
        <span className="text-zinc-300">/</span>
        <Link
          href="/terminos"
          className="hover:text-zinc-900 transition-colors"
        >
          Términos
        </Link>
      </nav>

      <div>
        <button
          type="button"
          onClick={handleTap}
          className="cursor-pointer transition-colors hover:text-zinc-600 active:scale-[0.98]"
        >
          {unlocked
            ? "Modo anfitrión activado · Hecho por Henry"
            : "© 2026 AQuien · Henry. Todos los derechos reservados."}
        </button>
      </div>
    </footer>
  );
}
