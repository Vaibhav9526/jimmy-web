# jimmy-web

A **non-functional UI prototype** of [Jimmy](https://github.com/Vaibhav9526/jimmy): an AI agent workspace that gets
things done, powered by Google Gemini. It shows how the product looks and flows. Nothing here talks
to a backend, and the sample data is made up.

The working product (API, worker, database, Supabase sign-in, agent runs) lives in
[Vaibhav9526/jimmy](https://github.com/Vaibhav9526/jimmy). This project only reproduces its screens with Next.js and Tailwind CSS, using
the same dark theme tokens, type scale and layout.

## Screens

| Route | What it shows |
| ----- | ------------- |
| `/` | Redirects to sign-in, as Jimmy does when Supabase Auth is on |
| `/signin` | Email one-time-code sign-in |
| `/app` | The shell (rail, bots and groups) with a chat, an activity trail, an approval card and the composer with voice |
| `/app/routines` | Scheduled and webhook routines with their status |
| `/app/integrations` | Apps and MCP servers |
| `/app/settings` | Model keys (Gemini, OpenAI-compatible) and language |

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
pnpm typecheck
```

## Accessibility

Skip links, one `h1` per page, labelled form fields, named icon buttons, `aria-current` on the active
navigation item, a visible focus ring and reduced-motion support.
