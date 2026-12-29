import Link from "next/link";
import { ArrowLeft, Gift } from "lucide-react";

export default function AcercaPage() {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5 text-sm text-slate-600 leading-relaxed">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Volver al inicio
      </Link>

      <div className="flex items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
          <Gift className="h-5 w-5" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Acerca de AQuien</h1>
      </div>

      <p>
        <strong>AQuien</strong> nació con una idea sencilla: eliminar los
        papelitos perdidos, las cuentas obligatorias y los spoilers al organizar
        un intercambio de regalos o amigo secreto.
      </p>
      <p>
        Con un diseño limpio y pensado para usarse directamente desde el
        celular, permite crear grupos con reglas de exclusión personalizadas,
        listas de deseos anónimas y compartir cada resultado de forma privada a
        través de WhatsApp.
      </p>
      <p>
        ¿Tienes sugerencias, comentarios o consultas comerciales? Escríbenos a:{" "}
        <strong className="text-slate-800">contacto@aquien.app</strong>
      </p>
    </article>
  );
}
