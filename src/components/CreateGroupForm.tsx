"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSecretSantaGroup } from "@/actions/gameActions";
import {
  Plus,
  Trash2,
  ShieldBan,
  ArrowRight,
  Calendar,
  Wallet,
  AlertCircle,
} from "lucide-react";

interface PlayerRow {
  tempId: string;
  name: string;
  excludedTempIds: string[];
  showExclusions: boolean;
}

export default function CreateGroupForm() {
  const router = useRouter();
  const [groupName, setGroupName] = useState("");
  const [budget, setBudget] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [players, setPlayers] = useState<PlayerRow[]>([
    { tempId: "1", name: "", excludedTempIds: [], showExclusions: false },
    { tempId: "2", name: "", excludedTempIds: [], showExclusions: false },
    { tempId: "3", name: "", excludedTempIds: [], showExclusions: false },
  ]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addPlayer = () => {
    setPlayers((prev) => [
      ...prev,
      {
        tempId: crypto.randomUUID(),
        name: "",
        excludedTempIds: [],
        showExclusions: false,
      },
    ]);
  };

  const removePlayer = (tempId: string) => {
    if (players.length <= 3) return;
    setPlayers((prev) =>
      prev
        .filter((p) => p.tempId !== tempId)
        .map((p) => ({
          ...p,
          excludedTempIds: p.excludedTempIds.filter((id) => id !== tempId),
        })),
    );
  };

  const updateName = (tempId: string, name: string) => {
    setPlayers((prev) =>
      prev.map((p) => (p.tempId === tempId ? { ...p, name } : p)),
    );
  };

  const toggleExclusionPanel = (tempId: string) => {
    setPlayers((prev) =>
      prev.map((p) =>
        p.tempId === tempId ? { ...p, showExclusions: !p.showExclusions } : p,
      ),
    );
  };

  const toggleExclusion = (playerId: string, targetId: string) => {
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.tempId !== playerId) return p;
        const exists = p.excludedTempIds.includes(targetId);
        return {
          ...p,
          excludedTempIds: exists
            ? p.excludedTempIds.filter((id) => id !== targetId)
            : [...p.excludedTempIds, targetId],
        };
      }),
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const res = await createSecretSantaGroup({
      name: groupName,
      budget,
      eventDate,
      players: players.map(({ tempId, name, excludedTempIds }) => ({
        tempId,
        name,
        excludedTempIds,
      })),
    });

    if (!res.success) {
      setError(res.error || "Error al crear el grupo");
      setLoading(false);
      return;
    }

    router.push("/sala/" + res.adminToken);
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Sección 1: Configuración general */}
      <section className="rounded-2xl border border-zinc-200/80 bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-5">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-900">
            Configuración del intercambio
          </h2>
          <p className="text-xs text-zinc-500">
            Define el nombre del grupo y las reglas básicas para todos.
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="groupName"
              className="block text-xs font-medium text-zinc-700"
            >
              Nombre del grupo <span className="text-emerald-600">*</span>
            </label>
            <input
              id="groupName"
              type="text"
              required
              placeholder="Ej. Intercambio Oficina, Familia Pérez..."
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50/40 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10 transition"
            />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="budget"
                className="flex items-center gap-1.5 text-xs font-medium text-zinc-700"
              >
                <Wallet
                  className="h-3.5 w-3.5 text-zinc-400"
                  strokeWidth={1.75}
                />
                Presupuesto sugerido
              </label>
              <input
                id="budget"
                type="text"
                placeholder="Ej. ₡15,000 o $25"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/40 px-3.5 py-2.5 text-sm tabular-nums text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10 transition"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="eventDate"
                className="flex items-center gap-1.5 text-xs font-medium text-zinc-700"
              >
                <Calendar
                  className="h-3.5 w-3.5 text-zinc-400"
                  strokeWidth={1.75}
                />
                Fecha de entrega
              </label>
              <input
                id="eventDate"
                type="text"
                placeholder="Ej. 24 de diciembre"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/40 px-3.5 py-2.5 text-sm tabular-nums text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10 transition"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sección 2: Participantes y exclusiones */}
      <section className="rounded-2xl border border-zinc-200/80 bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-5">
        <div className="flex items-baseline justify-between">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold tracking-tight text-zinc-900">
              Participantes{" "}
              <span className="ml-1 rounded-md bg-zinc-100 px-1.5 py-0.5 text-xs font-medium tabular-nums text-zinc-600">
                {players.length}
              </span>
            </h2>
            <p className="text-xs text-zinc-500">
              Mínimo 3 personas. Usa &ldquo;Evitar&rdquo; para restringir
              parejas.
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {players.map((player, index) => {
            const otherPlayers = players.filter(
              (p) => p.tempId !== player.tempId && p.name.trim() !== "",
            );

            return (
              <div
                key={player.tempId}
                className="rounded-xl border border-zinc-200/80 bg-zinc-50/50 p-2.5 transition-colors focus-within:border-zinc-300 focus-within:bg-white"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-zinc-200/70 text-[11px] font-semibold tabular-nums text-zinc-600">
                    {index + 1}
                  </span>

                  <input
                    type="text"
                    required
                    placeholder={`Nombre ${index + 1}`}
                    value={player.name}
                    onChange={(e) => updateName(player.tempId, e.target.value)}
                    className="w-full bg-transparent px-1.5 py-1.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                  />

                  <button
                    type="button"
                    onClick={() => toggleExclusionPanel(player.tempId)}
                    title="Configurar exclusiones"
                    className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                      player.excludedTempIds.length > 0
                        ? "border-amber-200 bg-amber-50 text-amber-800"
                        : "border-zinc-200/80 bg-white text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                    }`}
                  >
                    <ShieldBan className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span className="hidden sm:inline">Evitar</span>
                    {player.excludedTempIds.length > 0 && (
                      <span className="tabular-nums">
                        ({player.excludedTempIds.length})
                      </span>
                    )}
                  </button>

                  {players.length > 3 && (
                    <button
                      type="button"
                      onClick={() => removePlayer(player.tempId)}
                      className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 transition cursor-pointer"
                      title="Eliminar participante"
                    >
                      <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  )}
                </div>

                {player.showExclusions && (
                  <div className="mt-2.5 border-t border-zinc-200/70 pt-2.5 pl-8">
                    <p className="text-[11px] font-medium text-zinc-500 mb-2">
                      No puede regalarle a:
                    </p>
                    {otherPlayers.length === 0 ? (
                      <p className="text-xs text-zinc-400 italic">
                        Escribe los nombres de otros participantes primero.
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {otherPlayers.map((other) => {
                          const isExcluded = player.excludedTempIds.includes(
                            other.tempId,
                          );
                          return (
                            <button
                              key={other.tempId}
                              type="button"
                              onClick={() =>
                                toggleExclusion(player.tempId, other.tempId)
                              }
                              className={`rounded-full border px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                                isExcluded
                                  ? "border-zinc-900 bg-zinc-900 text-white"
                                  : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900"
                              }`}
                            >
                              {isExcluded ? "✕ " : "+ "}
                              {other.name}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={addPlayer}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-zinc-300 bg-zinc-50/40 py-2.5 text-xs font-medium text-zinc-600 hover:border-zinc-400 hover:bg-zinc-100/60 hover:text-zinc-900 active:scale-[0.99] transition cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
          Añadir participante
        </button>
      </section>

      {error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50/80 p-3.5 text-xs text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          <p>{error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="group flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm 
hover:bg-emerald-700	
 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none transition cursor-pointer"
      >
        <span>
          {loading ? "Generando sorteo..." : "Crear sala y generar enlaces"}
        </span>
        {!loading && (
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        )}
      </button>
    </form>
  );
}
