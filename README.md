# jimmy-web

A small web front end for [Jimmy](https://github.com/Vaibhav9526/jimmy), an AI agent workspace that
gets things done, powered by Google Gemini. It copies the layout of the real app (rail, chat list,
create menu, New bot dialog, pill header and composer) with Next.js and Tailwind CSS.

What works: **create an agent and chat with it.** Messages go to a server route that calls the Gemini
API. Agents and chats are saved in your browser only.

What does not: sign-in, routines, integrations and settings are screens only, with sample data. The
full product (API, worker, database, Supabase sign-in, multi-step agent runs, approvals) is in the
Jimmy repository.

## Skip sign-in (hackathon demo)

The sign-in page has a **Skip sign-in** button so reviewers can try the app without an account. It
exists for the hackathon demo only. The full Jimmy requires sign-in.

## Screens

| Route | What it shows |
| ----- | ------------- |
| `/` | Redirects to sign-in |
| `/signin` | Email one-time-code form, plus the hackathon skip |
| `/app` | Create your first agent, or opens the latest one |
| `/app/[botId]` | Chat with an agent, answered by Gemini |
| `/app/routines` | Routines (sample data) |
| `/app/integrations` | Apps and MCP servers (sample data) |
| `/app/settings` | Model keys and language (screen only) |

## Run it

Put a Gemini key in `.env.local` (copy `.env.example`; get a key at https://aistudio.google.com/apikey):

```bash
GEMINI_API_KEY=your-key
# GEMINI_MODEL=gemini-3.5-flash-lite   # optional
```

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
pnpm typecheck
```

## Accessibility

Skip links, one `h1` per page, labelled form fields, named icon buttons, `aria-current` on the active
navigation item, a visible focus ring and reduced-motion support.
