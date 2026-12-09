"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BotAvatar } from "./BotAvatar";
import { AVATAR_COLORS, AVATAR_SHAPES, useStore } from "@/lib/store";

export function NewBotDialog() {
  const { createOpen, setCreateOpen, createBot } = useStore();
  const router = useRouter();
  const [name, setName] = useState("");
  const [instructions, setInstructions] = useState("");
  const [shape, setShape] = useState(4);
  const [color, setColor] = useState<string>("#94A3B8");
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (createOpen && !dialog.open) dialog.showModal();
    if (!createOpen && dialog.open) dialog.close();
  }, [createOpen]);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    const bot = createBot({ name: trimmed, color, shape, instructions: instructions.trim() });
    setName("");
    setInstructions("");
    setCreateOpen(false);
    router.push(`/app/${bot.id}`);
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="new-bot-title"
      onClose={() => setCreateOpen(false)}
      className="m-auto w-[min(92vw,460px)] rounded-2xl border border-border bg-dialog p-0 text-foreground backdrop:bg-black/60"
    >
      <form onSubmit={submit}>
        <h2 id="new-bot-title" className="pt-5 text-center text-body font-medium">
          New bot
        </h2>
        <div className="flex justify-center py-5">
          <BotAvatar color={color} shape={shape} size={88} />
        </div>
        <div className="flex flex-col gap-3 px-6">
          <label htmlFor="bot-name" className="sr-only">
            Bot name
          </label>
          <input
            id="bot-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Name your Bot"
            maxLength={40}
            autoFocus
            className="h-10 rounded-xl border-2 border-ring bg-transparent px-3 text-center text-body placeholder:text-faint-foreground"
          />
          <label htmlFor="bot-instructions" className="sr-only">
            What should it do?
          </label>
          <textarea
            id="bot-instructions"
            value={instructions}
            onChange={(event) => setInstructions(event.target.value)}
            placeholder="What should it do? (optional)"
            maxLength={1000}
            rows={2}
            className="resize-none rounded-xl border border-input bg-transparent px-3 py-2 text-body-sm placeholder:text-faint-foreground"
          />
        </div>

        <div role="radiogroup" aria-label="Shape" className="grid grid-cols-8 gap-2 px-6 pt-4">
          {Array.from({ length: AVATAR_SHAPES }, (_, index) => (
            <button
              key={index}
              type="button"
              role="radio"
              aria-checked={shape === index}
              aria-label={`Shape ${index + 1}`}
              onClick={() => setShape(index)}
              className={`flex aspect-square items-center justify-center rounded-lg ${shape === index ? "ring-2 ring-foreground" : ""}`}
            >
              <BotAvatar color="#94A3B8" shape={index} size={28} />
            </button>
          ))}
        </div>
        <div role="radiogroup" aria-label="Color" className="flex flex-wrap justify-center gap-4 px-6 py-5">
          {AVATAR_COLORS.map((swatch) => (
            <button
              key={swatch}
              type="button"
              role="radio"
              aria-checked={color === swatch}
              aria-label={`Color ${swatch}`}
              onClick={() => setColor(swatch)}
              className={`size-[22px] rounded-full ${color === swatch ? "ring-2 ring-foreground ring-offset-2 ring-offset-dialog" : ""}`}
              style={{ background: swatch }}
            />
          ))}
        </div>

        <div className="flex justify-end gap-2 border-t border-border px-4 py-3">
          <button
            type="button"
            onClick={() => setCreateOpen(false)}
            className="h-8 rounded-lg px-3 text-body-sm transition hover:bg-accent"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!name.trim()}
            className="h-8 rounded-lg bg-primary px-3 text-body-sm font-medium text-primary-foreground disabled:opacity-40"
          >
            Create
          </button>
        </div>
      </form>
    </dialog>
  );
}
