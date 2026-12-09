/** Sample content for the Routines and Integrations screens. Nothing here is connected to a backend. */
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
