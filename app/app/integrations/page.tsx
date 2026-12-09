import { Shell } from "@/components/Shell";
import { connectors } from "@/lib/data";

export const metadata = { title: "Integrations · Jimmy" };

export default function Integrations() {
  return (
    <Shell active="/app/integrations">
      <div className="flex-1 overflow-y-auto px-6 py-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-heading2 font-medium tracking-tight">Integrations</h1>
          <p className="mt-1 text-body text-muted-foreground">
            Connect apps and any MCP server. Agents ask before they use a tool that can change something.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {connectors.map((connector) => (
              <li key={connector.name} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
                <span
                  aria-hidden="true"
                  className="flex size-10 items-center justify-center rounded-xl bg-secondary text-body-lg font-medium"
                >
                  {connector.name.charAt(0)}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-body font-medium">{connector.name}</h2>
                  <p className="truncate text-body-sm text-muted-foreground">{connector.note}</p>
                </div>
                <button
                  type="button"
                  className={`h-8 rounded-lg px-3 text-body-sm font-medium ${
                    connector.connected ? "bg-secondary" : "bg-primary text-primary-foreground"
                  }`}
                >
                  {connector.connected ? "Connected" : "Connect"}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
}
