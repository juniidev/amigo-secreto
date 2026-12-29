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
        particleCount: 90,
        spread: 80,
        origin: { y: 0.9 },
      });
      setTimeout(() => setUnlocked(false), 4000);
    }
  };

  return (
    <footer className="py-8 text-center text-xs text-slate-400 select-none space-y-3">
      <nav
        aria-label="Enlaces legales"
        className="flex flex-wrap items-center justify-center gap-4 text-slate-500"
      >
        <Link href="/acerca" className="hover:text-slate-800 transition">
          Acerca de
        </Link>
        <span>·</span>
        <Link href="/privacidad" className="hover:text-slate-800 transition">
          Privacidad
        </Link>
        <span>·</span>
        <Link href="/terminos" className="hover:text-slate-800 transition">
          Términos
        </Link>
      </nav>

      <div>
        <button
          type="button"
          onClick={handleTap}
          className="cursor-pointer transition hover:text-slate-600 active:scale-95"
        >
          {unlocked
            ? "🎅 ¡Modo Santa desbloqueado! Hecho con cariño por Henry"
            : "© 2026 AQuien · Henry. Todos los derechos reservados."}
        </button>
      </div>
    </footer>
  );
}
