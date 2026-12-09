import { Check, Mic, Paperclip, Search, SendHorizontal, Wrench, X } from "lucide-react";
import { BotAvatar } from "@/components/BotAvatar";
import { Shell } from "@/components/Shell";

export const metadata = { title: "Research Analyst · Jimmy" };

export default function Chat() {
  return (
    <Shell active="/app">
      <header className="flex items-center gap-3 border-b border-border px-6 py-3">
        <BotAvatar name="Research Analyst" color="#3EC5A8" />
        <div className="min-w-0">
          <h1 className="truncate text-heading3 font-medium">Research Analyst</h1>
          <p className="flex items-center gap-1.5 text-label text-muted-foreground">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-working" />
            Working · 3 of 5 steps
          </p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-6" role="log" aria-label="Conversation">
        <div className="mx-auto flex max-w-2xl flex-col gap-5">
          <div className="flex justify-end">
            <p className="max-w-[80%] rounded-2xl bg-chat-user px-4 py-2.5 text-body-lg">
              Find this week's three biggest stories about open-source AI, have the Fact Checker verify the
              claims, and send me a summary every morning.
            </p>
          </div>

          <div className="flex gap-3">
            <BotAvatar name="Research Analyst" color="#3EC5A8" size={28} />
            <div className="flex min-w-0 flex-col gap-3">
              <p className="text-body-lg">
                On it. I will search, hand the claims to the Fact Checker, and set up a morning routine.
              </p>
              <ul className="flex flex-col gap-1.5 text-body-sm text-muted-foreground" aria-label="Activity">
                <li className="flex items-center gap-2">
                  <Search size={14} aria-hidden="true" /> Searched the web for 6 sources
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} aria-hidden="true" className="text-success" /> Asked Fact Checker to verify 4 claims
                </li>
                <li className="flex items-center gap-2">
                  <Wrench size={14} aria-hidden="true" /> Drafting the routine "Morning news brief"
                </li>
              </ul>

              <section aria-labelledby="approval-title" className="rounded-2xl border border-border bg-card p-4">
                <h2 id="approval-title" className="text-body font-medium">
                  Create a routine?
                </h2>
                <p className="mt-1 text-body-sm text-muted-foreground">
                  "Morning news brief" will run every day at 8:00 and post its summary to this chat.
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-primary px-3 text-body-sm font-medium text-primary-foreground"
                  >
                    <Check size={14} aria-hidden="true" /> Approve
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-secondary px-3 text-body-sm font-medium"
                  >
                    <X size={14} aria-hidden="true" /> Decline
                  </button>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      <form className="border-t border-border px-6 py-4" aria-label="Send a message">
        <div className="mx-auto flex max-w-2xl items-end gap-2 rounded-2xl border border-input bg-card px-3 py-2">
          <button
            type="button"
            aria-label="Attach a file"
            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-accent"
          >
            <Paperclip size={18} aria-hidden="true" />
          </button>
          <label htmlFor="message" className="sr-only">
            Message Research Analyst
          </label>
          <textarea
            id="message"
            rows={1}
            placeholder="Message Research Analyst"
            className="min-h-9 flex-1 resize-none bg-transparent py-2 text-body-lg placeholder:text-faint-foreground"
          />
          <button
            type="button"
            aria-label="Speak your message"
            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-accent"
          >
            <Mic size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Send"
            className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground"
          >
            <SendHorizontal size={18} aria-hidden="true" />
          </button>
        </div>
      </form>
    </Shell>
  );
}
