"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import {
  getSavedEvents,
  removeEventFromHistory,
  SavedEvent,
} from "@/lib/localHistory";
import { Crown, Ticket, ArrowUpRight, X } from "lucide-react";

const EMPTY_EVENTS: SavedEvent[] = [];
let cachedRaw: string | null = null;
let cachedList: SavedEvent[] = EMPTY_EVENTS;

function getSnapshot(): SavedEvent[] {
  const raw = localStorage.getItem("aquien_my_events");
  if (raw === cachedRaw) return cachedList;
  cachedRaw = raw;
  cachedList = raw ? getSavedEvents() : EMPTY_EVENTS;
  return cachedList;
}

function getServerSnapshot(): SavedEvent[] {
  return EMPTY_EVENTS;
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("aquien-history-updated", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("aquien-history-updated", callback);
  };
}

export default function MyEventsList() {
  const events = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  if (events.length === 0) return null;

  const handleRemove = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    removeEventFromHistory(id);
    window.dispatchEvent(new Event("aquien-history-updated"));
  };

  return (
    <section className="space-y-2.5">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Tus intercambios{" "}
          <span className="tabular-nums">({events.length})</span>
        </h2>
        <span className="text-[11px] text-zinc-400">Guardados localmente</span>
      </div>

      <div className="divide-y divide-zinc-100 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        {events.map((ev) => (
          <Link
            key={ev.id}
            href={ev.url}
            className="group flex items-center justify-between gap-3 px-4 py-3 hover:bg-zinc-50/80 active:bg-zinc-100/70 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                  ev.role === "admin"
                    ? "border-amber-200/80 bg-amber-50 text-amber-700"
                    : "border-zinc-200/80 bg-zinc-50 text-zinc-700"
                }`}
              >
                {ev.role === "admin" ? (
                  <Crown className="h-4 w-4" strokeWidth={1.75} />
                ) : (
                  <Ticket className="h-4 w-4" strokeWidth={1.75} />
                )}
              </span>

              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-zinc-900">
                  {ev.groupName}
                </p>
                <p className="truncate text-xs text-zinc-500">
                  {ev.role === "admin"
                    ? "Anfitrión de la sala"
                    : `Invitado · ${ev.participantName}`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <span className="inline-flex items-center gap-0.5 rounded-md px-2 py-1 text-xs font-medium text-zinc-600 group-hover:text-zinc-900 transition-colors">
                Entrar
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 group-hover:text-zinc-900 transition-colors" />
              </span>
              <button
                type="button"
                onClick={(e) => handleRemove(e, ev.id)}
                title="Quitar de la lista"
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
