"use client";

import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, Plus } from "lucide-react";
import { BotAvatar } from "@/components/BotAvatar";
import { useStore } from "@/lib/store";

export default function Chat() {
  const { botId } = useParams<{ botId: string }>();
  const { ready, bots, messages, addMessage } = useStore();
  const bot = bots.find((candidate) => candidate.id === botId);
  const thread = messages[botId] ?? [];
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottom.current?.scrollIntoView({ block: "end" });
  }, [thread.length, busy]);

  if (!ready) return null;
  if (!bot) {
    return (
      <div className="flex flex-1 items-center justify-center px-6 text-center text-body text-muted-foreground">
        This agent is not in this browser. Create a new one with the + button.
      </div>
    );
  }

  async function send() {
    const value = text.trim();
    if (!value || busy || !bot) return;
    setText("");
    setBusy(true);
    const history = addMessage(bot.id, { role: "user", text: value });
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: bot.name,
          instructions: bot.instructions,
          messages: history.filter((message) => !message.error).map(({ role, text }) => ({ role, text })),
        }),
      });
      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) throw new Error(data.error ?? "The model did not answer.");
      addMessage(bot.id, { role: "model", text: data.reply });
    } catch (error) {
      addMessage(bot.id, {
        role: "model",
        text: error instanceof Error ? error.message : "Something went wrong.",
        error: true,
      });
    } finally {
      setBusy(false);
    }
  }

  const first = thread[0];
  return (
    <>
      <header className="flex justify-center pt-4">
        <h1 className="flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-body font-medium">
          <BotAvatar color={bot.color} shape={bot.shape} size={22} />
          {bot.name}
        </h1>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-6" role="log" aria-live="polite" aria-label="Conversation">
        <div className="mx-auto flex max-w-3xl flex-col gap-4">
          {first && (
            <p className="text-center text-label text-muted-foreground">
              Today {new Date(first.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
            </p>
          )}
          {thread.map((message) =>
            message.role === "user" ? (
              <div key={message.id} className="flex justify-end">
                <p className="max-w-[80%] whitespace-pre-wrap rounded-2xl bg-chat-user px-4 py-2.5 text-body-lg">
                  {message.text}
                </p>
              </div>
            ) : (
              <p
                key={message.id}
                className={`max-w-[85%] whitespace-pre-wrap text-body-lg ${message.error ? "text-destructive" : ""}`}
                role={message.error ? "alert" : undefined}
              >
                {message.text}
              </p>
            ),
          )}
          {busy && <p className="text-body-sm text-muted-foreground">{bot.name} is thinking…</p>}
          <div ref={bottom} />
        </div>
      </div>

      <form
        className="px-6 pb-5"
        aria-label={`Message ${bot.name}`}
        onSubmit={(event) => {
          event.preventDefault();
          void send();
        }}
      >
        <div className="mx-auto flex max-w-[950px] items-end gap-2 rounded-[28px] bg-card px-2.5 py-2.5">
          <button
            type="button"
            aria-label="Add"
            className="flex size-[34px] shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:bg-accent"
          >
            <Plus size={18} aria-hidden="true" />
          </button>
          <label htmlFor="message" className="sr-only">
            Message {bot.name}
          </label>
          <textarea
            id="message"
            rows={1}
            value={text}
            maxLength={4000}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                void send();
              }
            }}
            placeholder={`Message ${bot.name}`}
            className="max-h-40 min-h-[34px] flex-1 resize-none bg-transparent px-1 py-1.5 text-body-lg placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            aria-label="Send"
            disabled={!text.trim() || busy}
            className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition disabled:bg-accent disabled:text-muted-foreground"
          >
            <ArrowUp size={18} aria-hidden="true" />
          </button>
        </div>
      </form>
    </>
  );
}
