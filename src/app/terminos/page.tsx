import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TerminosPage() {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5 text-sm text-slate-600 leading-relaxed">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Volver al inicio
      </Link>

      <h1 className="text-2xl font-bold text-slate-900">Términos de Uso</h1>

      <p>
        Al utilizar <strong>AQuien</strong>, aceptas hacer un uso responsable de
        la plataforma. El servicio se ofrece de forma gratuita para organizar
        intercambios de regalos personales, familiares o laborales.
      </p>
      <p>
        Cada participante y organizador es responsable de resguardar su enlace
        privado. AQuien no se hace responsable por la pérdida de enlaces no
        guardados ni por los acuerdos físicos de entrega de regalos entre los
        participantes.
      </p>
    </article>
  );
}
