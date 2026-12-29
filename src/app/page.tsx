import CreateGroupForm from "@/components/CreateGroupForm";
import MyEventsList from "@/components/MyEventsList";
import JoinWithCode from "@/components/JoinWithCode";
import { Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3 text-left sm:text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white px-3 py-1 text-xs font-medium text-zinc-600 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          <Sparkles
            className="h-3.5 w-3.5 text-emerald-600"
            strokeWidth={1.75}
          />
          <span>Sorteos privados sin registros</span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
          AQuien
        </h1>

        <p className="mx-auto max-w-md text-sm leading-relaxed text-zinc-500 sm:text-base">
          Organiza tu intercambio en segundos, define exclusiones y comparte
          cada enlace secreto directo por WhatsApp.
        </p>
      </header>

      <JoinWithCode />
      <MyEventsList />
      <CreateGroupForm />
    </div>
  );
}
