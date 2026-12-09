import { Pause, Play } from "lucide-react";
import { Shell } from "@/components/Shell";
import { routines } from "@/lib/data";

export const metadata = { title: "Routines · Jimmy" };

export default function Routines() {
  return (
    <Shell active="/app/routines">
      <div className="flex-1 overflow-y-auto px-6 py-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-heading2 font-medium tracking-tight">Routines</h1>
          <p className="mt-1 text-body text-muted-foreground">
            Agents that run on a schedule or from a webhook. Every run is recorded.
          </p>
          <ul className="mt-6 flex flex-col gap-3">
            {routines.map((routine) => (
              <li key={routine.name} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-body-lg font-medium">{routine.name}</h2>
                  <p className="text-body-sm text-muted-foreground">
                    {routine.schedule} · {routine.bot}
                  </p>
                  <p className="text-caption text-faint-foreground">{routine.last}</p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-label ${
                    routine.status === "Active" ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
                  }`}
                >
                  {routine.status}
                </span>
                <button
                  type="button"
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-secondary px-3 text-body-sm font-medium"
                >
                  {routine.status === "Active" ? (
                    <Pause size={14} aria-hidden="true" />
                  ) : (
                    <Play size={14} aria-hidden="true" />
                  )}
                  {routine.status === "Active" ? "Pause" : "Resume"}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
}
