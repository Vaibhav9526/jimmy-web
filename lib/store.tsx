"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export const AVATAR_COLORS = [
  "#FFFFFF",
  "#A78BFA",
  "#22C55E",
  "#F97316",
  "#14B8A6",
  "#3B82F6",
  "#FBBF24",
  "#A0845C",
  "#EF4444",
  "#EC4899",
  "#94A3B8",
] as const;

export const AVATAR_SHAPES = 8;

export type Bot = { id: string; name: string; color: string; shape: number; instructions: string };
export type Message = { id: string; role: "user" | "model"; text: string; at: number; error?: boolean };

type Store = {
  ready: boolean;
  bots: Bot[];
  messages: Record<string, Message[]>;
  createOpen: boolean;
  setCreateOpen: (open: boolean) => void;
  createBot: (input: Omit<Bot, "id">) => Bot;
  addMessage: (botId: string, message: Omit<Message, "id" | "at">) => Message[];
};

const KEY = "jimmy-web:v1";
const StoreContext = createContext<Store | null>(null);

function id() {
  return Math.random().toString(36).slice(2, 10);
}

/** Agents and chats live in this browser only. Nothing is stored on a server. */
export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bots, setBots] = useState<Bot[]>([]);
  const [messages, setMessages] = useState<Record<string, Message[]>>({});
  const [ready, setReady] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
      if (saved) {
        setBots(saved.bots ?? []);
        setMessages(saved.messages ?? {});
      }
    } catch {
      // A blocked or corrupt store just starts empty.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ bots, messages }));
    } catch {
      // Storage can be full or disabled; the session still works.
    }
  }, [bots, messages, ready]);

  const createBot = useCallback((input: Omit<Bot, "id">) => {
    const bot = { ...input, id: id() };
    setBots((current) => [bot, ...current]);
    return bot;
  }, []);

  const addMessage = useCallback((botId: string, message: Omit<Message, "id" | "at">) => {
    const next: Message = { ...message, id: id(), at: Date.now() };
    let all: Message[] = [];
    setMessages((current) => {
      all = [...(current[botId] ?? []), next];
      return { ...current, [botId]: all };
    });
    return all;
  }, []);

  const value = useMemo(
    () => ({ ready, bots, messages, createOpen, setCreateOpen, createBot, addMessage }),
    [ready, bots, messages, createOpen, createBot, addMessage],
  );
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}
