import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacidadPage() {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5 text-sm text-slate-600 leading-relaxed">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Volver al inicio
      </Link>

      <h1 className="text-2xl font-bold text-slate-900">
        Política de Privacidad
      </h1>
      <p className="text-xs text-slate-400">
        Última actualización: Noviembre 2026
      </p>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-slate-800">
          1. Información que recopilamos
        </h2>
        <p>
          <strong>AQuien</strong> no requiere registro de cuentas ni solicita
          correos electrónicos o contraseñas. Únicamente almacenamos los nombres
          de los participantes, las reglas de exclusión, detalles opcionales del
          evento (presupuesto y fecha) y las listas de deseos que los propios
          usuarios deciden escribir para realizar el sorteo.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-slate-800">
          2. Almacenamiento local y seguridad
        </h2>
        <p>
          Cada sala y cada enlace de participante utiliza identificadores únicos
          aleatorios (UUID). Adicionalmente, utilizamos el almacenamiento local
          del navegador (<code>localStorage</code>) exclusivamente en tu
          dispositivo para mostrarte un acceso rápido a los intercambios en los
          que participas.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-slate-800">
          3. Publicidad y Cookies de terceros (Google AdSense)
        </h2>
        <p>
          Este sitio utiliza <strong>Google AdSense</strong> para mostrar
          anuncios. Google y sus socios utilizan cookies para mostrar anuncios
          relevantes basados en las visitas anteriores del usuario a este sitio
          web o a otros sitios en Internet. Los usuarios pueden inhabilitar la
          publicidad personalizada visitando la{" "}
          <a
            href="https://google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-rose-600 underline"
          >
            Configuración de anuncios de Google
          </a>
          .
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-slate-800">
          4. Eliminación de datos
        </h2>
        <p>
          El organizador de cada intercambio puede eliminar permanentemente su
          sala y todos los datos asociados en cualquier momento mediante el
          botón <strong>Eliminar sala</strong> disponible en su panel de
          administración.
        </p>
      </section>
    </article>
  );
}
