import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import WhatsappShareBtn from "@/components/WhatsappShareBtn";
import AdminRoomControls from "@/components/AdminRoomControls";
import { Calendar, Wallet, Info } from "lucide-react";

export const instant = false;

interface AdminRoomPageProps {
  params: Promise<{ adminToken: string }>;
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

export default async function AdminRoomPage({ params }: AdminRoomPageProps) {
  const { adminToken } = await params;

  if (!adminToken) {
    notFound();
  }

  const group = await prisma.group.findUnique({
    where: { adminToken },
    include: {
      participants: {
        orderBy: { name: "asc" },
      },
    },
  });

  if (!group) {
    notFound();
  }

  const viewedCount = group.participants.filter((p) => p.hasViewed).length;
  const totalCount = group.participants.length;

  return (
    <div className="space-y-6">
      <AdminRoomControls adminToken={group.adminToken} groupName={group.name} />

      {/* Tarjeta resumen del evento */}
      <section className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium uppercase tracking-wider text-emerald-600">
              Panel del anfitrión
            </span>
            <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium tabular-nums text-zinc-600">
              {viewedCount}/{totalCount} abiertos
            </span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
            {group.name}
          </h1>
        </div>

        {(group.budget || group.eventDate) && (
          <div className="grid grid-cols-2 gap-3 border-t border-zinc-100 pt-4">
            {group.budget && (
              <div className="space-y-0.5">
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-400">
                  <Wallet className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Presupuesto
                </span>
                <p className="text-sm font-semibold tabular-nums text-zinc-900">
                  {group.budget}
                </p>
              </div>
            )}
            {group.eventDate && (
              <div className="space-y-0.5">
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-400">
                  <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Entrega
                </span>
                <p className="text-sm font-semibold tabular-nums text-zinc-900">
                  {group.eventDate}
                </p>
              </div>
            )}
          </div>
        )}

        <div className="flex items-start gap-2.5 rounded-xl border border-zinc-200/70 bg-zinc-50/70 p-3 text-xs leading-relaxed text-zinc-500">
          <Info
            className="h-4 w-4 shrink-0 text-zinc-400 mt-0.5"
            strokeWidth={1.75}
          />
          <p>
            Envía cada enlace privado por WhatsApp. Nadie más podrá ver a quién
            le tocó a cada persona.
          </p>
        </div>
      </section>

      {/* Lista de participantes con avatares */}
      <section className="rounded-2xl border border-zinc-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden">
        <div className="border-b border-zinc-100 px-6 py-4">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-900">
            Invitaciones privadas
          </h2>
        </div>

        <div className="divide-y divide-zinc-100">
          {group.participants.map((participant) => (
            <div
              key={participant.id}
              className="flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-zinc-50/60 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200/80 bg-zinc-100/80 text-xs font-semibold text-zinc-700">
                  {getInitials(participant.name)}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-900">
                    {participant.name}
                  </p>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        participant.hasViewed ? "bg-emerald-500" : "bg-zinc-300"
                      }`}
                    />
                    <span
                      className={
                        participant.hasViewed
                          ? "font-medium text-emerald-700"
                          : "text-zinc-400"
                      }
                    >
                      {participant.hasViewed ? "Ya vio su amigo" : "Pendiente"}
                    </span>
                  </div>
                </div>
              </div>

              <WhatsappShareBtn
                participantName={participant.name}
                participantToken={participant.token}
                groupName={group.name}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
