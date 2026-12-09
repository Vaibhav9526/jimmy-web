/** Sample content. Nothing here is connected to a backend. */
export const botColors = ["#3EC5A8", "#F5A03C", "#6A6BF5", "#9B5CF6", "#3B82F6", "#F2622A", "#D9508A"] as const;

export type Bot = { id: string; name: string; role: string; color: (typeof botColors)[number]; working?: boolean };

export const bots: Bot[] = [
  { id: "research", name: "Research Analyst", role: "Finds and checks sources", color: "#3EC5A8", working: true },
  { id: "inbox", name: "Inbox Manager", role: "Triages mail and drafts replies", color: "#F5A03C" },
  { id: "planner", name: "Trip Planner", role: "Plans and books travel", color: "#6A6BF5" },
  { id: "reviewer", name: "Fact Checker", role: "Verifies claims", color: "#D9508A" },
];

export const routines = [
  { name: "Morning news brief", schedule: "Every day at 8:00", bot: "Research Analyst", status: "Active", last: "Ran today, 8:00" },
  { name: "Inbox triage", schedule: "Weekdays at 9:30", bot: "Inbox Manager", status: "Active", last: "Ran today, 9:30" },
  { name: "Weekly expenses summary", schedule: "Fridays at 17:00", bot: "Trip Planner", status: "Paused", last: "Paused after 3 failures" },
];

export const connectors = [
  { name: "Gmail", note: "Read and draft mail", connected: true },
  { name: "Google Calendar", note: "Read and create events", connected: true },
  { name: "Slack", note: "Post to channels", connected: false },
  { name: "GitHub", note: "Issues and pull requests", connected: false },
  { name: "Notion", note: "Search and edit pages", connected: false },
  { name: "Custom MCP server", note: "Connect any MCP server by URL", connected: false },
];
