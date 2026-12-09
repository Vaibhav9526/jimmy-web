import Link from "next/link";
import { Logo } from "@/components/Logo";

export const metadata = { title: "Sign in · Jimmy" };

export default function SignIn() {
  return (
    <main id="main-content" className="flex min-h-full flex-col items-center justify-center px-6 py-16">
      <a
        href="#code"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
      >
        Skip to the code field
      </a>
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-4 text-center">
          <Logo />
          <h1 className="text-heading1 font-medium tracking-tight">Sign in to Jimmy</h1>
          <p className="text-body text-muted-foreground">
            We email you a one-time code. Only approved addresses can enter.
          </p>
        </div>

        <form className="flex flex-col gap-4" aria-label="Sign in with an email code">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-label text-muted-foreground">
              Email address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="h-10 rounded-lg border border-input bg-transparent px-3 text-body placeholder:text-faint-foreground"
            />
          </div>
          <button
            type="button"
            className="h-10 rounded-lg bg-secondary text-body font-medium transition hover:bg-accent"
          >
            Send code
          </button>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="code" className="text-label text-muted-foreground">
              6-digit code
            </label>
            <input
              id="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="000000"
              className="h-10 rounded-lg border border-input bg-transparent px-3 text-center font-mono text-body-lg tracking-[0.5em] placeholder:text-faint-foreground"
            />
          </div>
          <Link
            href="/app"
            className="flex h-10 items-center justify-center rounded-lg bg-primary text-body font-medium text-primary-foreground transition hover:opacity-90"
          >
            Continue
          </Link>
        </form>

        <div className="mt-6 border-t border-border pt-5 text-center">
          <Link
            href="/app"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-input px-4 text-body font-medium transition hover:bg-accent"
          >
            Skip sign-in
          </Link>
          <p className="mt-2 text-caption text-faint-foreground">
            Hackathon demo only: this lets reviewers try the app without an account. The full Jimmy
            requires sign-in.
          </p>
        </div>

        <p className="mt-8 text-center text-caption text-faint-foreground">
          Powered by Google Gemini · English and हिन्दी
        </p>
      </div>
    </main>
  );
}
