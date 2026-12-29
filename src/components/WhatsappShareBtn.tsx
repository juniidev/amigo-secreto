"use client";

import { useState } from "react";
import { Send, Copy, Check } from "lucide-react";

interface WhatsappShareBtnProps {
  participantName: string;
  participantToken: string;
  groupName: string;
}

export default function WhatsappShareBtn({
  participantName,
  participantToken,
  groupName,
}: WhatsappShareBtnProps) {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    return window.location.origin + "/revelar/" + participantToken;
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(getShareUrl());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsapp = () => {
    const raw =
      "Hola " +
      participantName +
      ", ya está listo el sorteo de *" +
      groupName +
      "* en AQuien. Abre tu sobre privado aquí para descubrir a quién te toca regalarle: " +
      getShareUrl();

    const url = new URL("https://wa.me");
    url.searchParams.set("text", raw);
    window.location.assign(url.toString());
  };

  return (
    <div className="flex items-center gap-1.5 shrink-0">
      <button
        type="button"
        onClick={handleCopy}
        title="Copiar enlace privado"
        className="inline-flex items-center gap-1 rounded-lg border border-zinc-200/80 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 active:scale-95 transition cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={2} />
            <span className="text-emerald-700">Copiado</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 text-zinc-400" strokeWidth={1.75} />
            <span className="hidden sm:inline">Copiar</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleWhatsapp}
        className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 active:scale-95 transition cursor-pointer"
      >
        <Send className="h-3 w-3" strokeWidth={2} />
        <span>WhatsApp</span>
      </button>
    </div>
  );
}
