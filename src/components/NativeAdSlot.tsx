"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface NativeAdSlotProps {
  slotId?: string;
  format?: "auto" | "fluid";
  layoutKey?: string;
}

export default function NativeAdSlot({
  slotId = process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID,
  format = "fluid",
  layoutKey = "-fb+5w+4e-db+86",
}: NativeAdSlotProps) {
  const adPushed = useRef(false);
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  useEffect(() => {
    if (!clientId || !slotId || adPushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      adPushed.current = true;
    } catch {
      // Ignorar errores en modo desarrollo o bloqueadores
    }
  }, [clientId, slotId]);

  // Mientras no tengas aprobado AdSense, no muestra espacios vacíos
  if (!clientId || !slotId) {
    return null;
  }

  return (
    <aside
      aria-label="Publicidad"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-2 overflow-hidden"
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
          Publicidad
        </span>
      </div>

      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-ad-layout-key={layoutKey}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
