import { Shell } from "@/components/Shell";

export const metadata = { title: "Settings · Jimmy" };

function Field({ id, label, placeholder, type = "text" }: { id: string; label: string; placeholder: string; type?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-label text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className="h-10 rounded-lg border border-input bg-transparent px-3 text-body placeholder:text-faint-foreground"
      />
    </div>
  );
}

export default function Settings() {
  return (
    <Shell active="/app/settings">
      <div className="flex-1 overflow-y-auto px-6 py-8">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-heading2 font-medium tracking-tight">Settings</h1>

          <section aria-labelledby="models" className="mt-8">
            <h2 id="models" className="text-heading3 font-medium">
              Models
            </h2>
            <p className="mt-1 text-body-sm text-muted-foreground">
              Bring your own key. Keys are stored encrypted.
            </p>

            <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-body-lg font-medium">Google Gemini</h3>
                <span className="rounded-full bg-success/20 px-2.5 py-1 text-label text-success">Recommended</span>
              </div>
              <Field id="gemini-key" label="API key" placeholder="AIza…" type="password" />
              <p className="text-body-sm text-muted-foreground">
                Also works with Gemini on Vertex AI using your project and region.
              </p>
            </div>

            <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
              <h3 className="text-body-lg font-medium">OpenAI-compatible</h3>
              <Field id="base-url" label="Base URL" placeholder="https://api.sarvam.ai/v2" />
              <Field id="compat-key" label="API key" placeholder="Key" type="password" />
              <Field id="model-id" label="Model id" placeholder="model-name" />
            </div>
          </section>

          <section aria-labelledby="language" className="mt-10">
            <h2 id="language" className="text-heading3 font-medium">
              Language
            </h2>
            <div role="radiogroup" aria-label="Language" className="mt-3 flex gap-2">
              <button type="button" role="radio" aria-checked="true" className="h-9 rounded-lg bg-primary px-4 text-body font-medium text-primary-foreground">
                English
              </button>
              <button type="button" role="radio" aria-checked="false" className="h-9 rounded-lg bg-secondary px-4 text-body font-medium">
                हिन्दी
              </button>
            </div>
          </section>
        </div>
      </div>
    </Shell>
  );
}
