import Link from "next/link";
import { CalendarClock, MessageSquare, Plug, Plus, Settings } from "lucide-react";
import { BotAvatar } from "./BotAvatar";
import { Logo } from "./Logo";
import { bots } from "@/lib/data";

const nav = [
  { href: "/app", label: "Chats", icon: MessageSquare },
  { href: "/app/routines", label: "Routines", icon: CalendarClock },
  { href: "/app/integrations", label: "Integrations", icon: Plug },
  { href: "/app/settings", label: "Settings", icon: Settings },
] as const;

export function Shell({ active, children }: { active: string; children: React.ReactNode }) {
  return (
    <div className="flex h-dvh overflow-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
      >
        Skip to main content
      </a>

      <nav aria-label="Primary" className="flex w-14 shrink-0 flex-col items-center gap-2 border-r border-border py-3">
        <Link href="/app" aria-label="Jimmy home" className="mb-2">
          <Logo size={32} />
        </Link>
        {nav.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-label={label}
            aria-current={active === href ? "page" : undefined}
            title={label}
            className={`flex size-10 items-center justify-center rounded-xl transition hover:bg-accent ${
              active === href ? "bg-sidebar-accent" : "text-muted-foreground"
            }`}
          >
            <Icon size={20} aria-hidden="true" />
          </Link>
        ))}
      </nav>

      <aside aria-label="Bots and groups" className="hidden w-64 shrink-0 flex-col border-r border-border bg-sidebar md:flex">
        <div className="flex items-center justify-between px-4 py-4">
          <span className="text-heading3 font-medium">Jimmy</span>
          <button
            type="button"
            aria-label="New chat"
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-accent"
          >
            <Plus size={18} aria-hidden="true" />
          </button>
        </div>
        <h2 className="px-4 pb-1 text-caption uppercase tracking-wide text-faint-foreground">Bots</h2>
        <ul className="flex flex-col gap-0.5 px-2">
          {bots.map((bot, index) => (
            <li key={bot.id}>
              <Link
                href="/app"
                aria-current={active === "/app" && index === 0 ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-2 py-2 transition hover:bg-sidebar-accent ${
                  active === "/app" && index === 0 ? "bg-sidebar-accent" : ""
                }`}
              >
                <BotAvatar name={bot.name} color={bot.color} size={28} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-body">{bot.name}</span>
                  <span className="block truncate text-caption text-faint-foreground">{bot.role}</span>
                </span>
                {bot.working ? (
                  <span role="img" aria-label="Working" className="size-2 rounded-full bg-success" />
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
        <h2 className="px-4 pb-1 pt-5 text-caption uppercase tracking-wide text-faint-foreground">Groups</h2>
        <ul className="px-2">
          <li>
            <Link href="/app" className="flex items-center gap-3 rounded-lg px-2 py-2 transition hover:bg-sidebar-accent">
              <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-lg bg-secondary text-label">
                #
              </span>
              <span className="text-body">Weekly research</span>
            </Link>
          </li>
        </ul>
        <div className="mt-auto border-t border-border px-4 py-3 text-label text-muted-foreground">
          you@example.com
          <Link href="/signin" className="ml-2 text-link underline-offset-2 hover:underline">
            Sign out
          </Link>
        </div>
      </aside>

      <main id="main-content" tabIndex={-1} className="flex min-w-0 flex-1 flex-col">
        {children}
      </main>
    </div>
  );
}
