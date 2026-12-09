"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Bell, CalendarClock, MessagesSquare, PanelLeft, Plug, Plus, Search, Settings } from "lucide-react";
import { BotAvatar } from "./BotAvatar";
import { NewBotDialog } from "./NewBotDialog";
import { useStore } from "@/lib/store";

const circle =
  "flex size-9 items-center justify-center rounded-full bg-card text-muted-foreground transition hover:bg-accent hover:text-foreground";

export function Shell({ children }: { children: React.ReactNode }) {
  const { bots, messages, setCreateOpen } = useStore();
  const pathname = usePathname();
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menu) return;
    const close = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenu(false);
    };
    const escape = (event: KeyboardEvent) => event.key === "Escape" && setMenu(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", escape);
    };
  }, [menu]);

  const onChats = pathname === "/app" || /^\/app\/(?!routines|integrations|settings)/.test(pathname);
  const shown = bots.filter((bot) => bot.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="flex h-dvh overflow-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
      >
        Skip to main content
      </a>

      <nav aria-label="Primary" className="flex w-[70px] shrink-0 flex-col items-center gap-3 border-r border-border pt-4">
        <Link
          href="/app"
          aria-label="Chats"
          aria-current={onChats ? "page" : undefined}
          className={`flex size-[34px] items-center justify-center rounded-xl ${onChats ? "bg-card text-foreground" : "text-muted-foreground"}`}
        >
          <MessagesSquare size={18} aria-hidden="true" />
        </Link>
        <Link
          href="/app/routines"
          aria-label="Routines"
          aria-current={pathname === "/app/routines" ? "page" : undefined}
          className={`flex size-[34px] items-center justify-center rounded-xl ${pathname === "/app/routines" ? "bg-card text-foreground" : "text-muted-foreground"}`}
        >
          <CalendarClock size={18} aria-hidden="true" />
        </Link>
      </nav>

      {!collapsed && (
        <aside aria-label="Chats" className="relative hidden w-[313px] shrink-0 flex-col border-r border-border md:flex">
          <div className="flex items-center gap-2 px-3 pt-3">
            <button type="button" aria-label="Collapse sidebar" onClick={() => setCollapsed(true)} className={circle}>
              <PanelLeft size={16} aria-hidden="true" />
            </button>
            <span className="flex-1" />
            <button type="button" aria-label="Search" onClick={() => setMenu(true)} className={circle}>
              <Search size={16} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Notifications" className={circle}>
              <Bell size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Create"
              aria-expanded={menu}
              onClick={() => setMenu((open) => !open)}
              className={circle}
            >
              <Plus size={16} aria-hidden="true" />
            </button>
          </div>

          {menu && (
            <div
              ref={menuRef}
              role="menu"
              aria-label="Create"
              className="absolute left-2 top-14 z-30 w-[260px] rounded-xl border border-border bg-popover p-1 shadow-2xl"
            >
              <div className="flex items-center gap-2 border-b border-border px-3 py-2 text-body-sm">
                <label htmlFor="to" className="text-muted-foreground">
                  To:
                </label>
                <input
                  id="to"
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search"
                  className="min-w-0 flex-1 bg-transparent placeholder:text-faint-foreground"
                />
              </div>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenu(false);
                  setCreateOpen(true);
                }}
                className="mt-1 flex w-full items-center gap-2 rounded-lg bg-accent px-3 py-2 text-left text-body-sm"
              >
                <Plus size={14} aria-hidden="true" /> New bot
              </button>
              {["Import an agent", "New group chat", "New private space"].map((label) => (
                <button
                  key={label}
                  type="button"
                  role="menuitem"
                  aria-disabled="true"
                  title="Not part of this prototype"
                  className="flex w-full cursor-not-allowed items-center gap-2 rounded-lg px-3 py-2 text-left text-body-sm text-muted-foreground"
                >
                  <span className="size-3.5 rounded border border-input" aria-hidden="true" /> {label}
                </button>
              ))}
              {shown.length > 0 && <div className="my-1 border-t border-border" />}
              {shown.map((bot) => (
                <button
                  key={bot.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenu(false);
                    router.push(`/app/${bot.id}`);
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-body-sm hover:bg-accent"
                >
                  <BotAvatar color={bot.color} shape={bot.shape} size={16} /> {bot.name}
                </button>
              ))}
            </div>
          )}

          <h2 className="px-5 pb-1 pt-5 text-body-sm text-muted-foreground">Personal</h2>
          <ul className="flex flex-col gap-1 overflow-y-auto px-2">
            {bots.length === 0 && (
              <li className="px-3 py-2 text-body-sm text-faint-foreground">No agents yet. Press + to create one.</li>
            )}
            {bots.map((bot) => {
              const last = messages[bot.id]?.at(-1);
              const active = pathname === `/app/${bot.id}`;
              return (
                <li key={bot.id}>
                  <Link
                    href={`/app/${bot.id}`}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-card ${active ? "bg-card" : ""}`}
                  >
                    <BotAvatar color={bot.color} shape={bot.shape} size={28} />
                    <span className="min-w-0 flex-1 truncate text-body font-medium">{bot.name}</span>
                    {last && (
                      <time className="text-label text-muted-foreground" dateTime={new Date(last.at).toISOString()}>
                        {new Date(last.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
                      </time>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto flex items-center gap-3 px-4 pb-4">
            <Link
              href="/app/settings"
              aria-label="Settings"
              className="flex size-9 items-center justify-center rounded-full bg-card text-body font-medium"
            >
              O
            </Link>
            <Link
              href="/app/integrations"
              className="flex h-9 flex-1 items-center gap-2 rounded-xl bg-card px-3 text-body-sm font-medium transition hover:bg-accent"
            >
              <Plug size={14} aria-hidden="true" /> Connect apps
            </Link>
            <Link href="/app/settings" aria-label="Model settings" className={circle}>
              <Settings size={16} aria-hidden="true" />
            </Link>
          </div>
        </aside>
      )}

      {collapsed && (
        <button
          type="button"
          aria-label="Expand sidebar"
          onClick={() => setCollapsed(false)}
          className={`${circle} absolute left-[82px] top-3 z-20`}
        >
          <PanelLeft size={16} aria-hidden="true" />
        </button>
      )}

      <main id="main-content" tabIndex={-1} className="relative flex min-w-0 flex-1 flex-col">
        {children}
      </main>
      <NewBotDialog />
    </div>
  );
}
