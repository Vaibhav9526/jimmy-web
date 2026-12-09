"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Plus } from "lucide-react";
import { useStore } from "@/lib/store";

export default function Home() {
  const { ready, bots, setCreateOpen } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (ready && bots[0]) router.replace(`/app/${bots[0].id}`);
  }, [ready, bots, router]);

  if (!ready || bots[0]) return null;
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-heading2 font-medium tracking-tight">Create your first agent</h1>
      <p className="max-w-sm text-body text-muted-foreground">
        Give it a name and tell it what to do, then chat with it. Replies come from Google Gemini.
      </p>
      <button
        type="button"
        onClick={() => setCreateOpen(true)}
        className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-body font-medium text-primary-foreground"
      >
        <Plus size={16} aria-hidden="true" /> New bot
      </button>
    </div>
  );
}
