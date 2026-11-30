# Fernly — Project Management Workspace

**Fernly** is a calm project management workspace built as a Google AI Studio applet. It features dashboard analytics, drag-and-drop kanban tasks, a team calendar, and live appearance customization.

<img width="1919" height="893" alt="image" src="https://github.com/user-attachments/assets/1fccd9db-f404-48dd-a292-646315b06df0" />

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) components
- [Framer Motion](https://www.framer.com/motion/) animations
- [Google Gen AI SDK](https://www.npmjs.com/package/@google/genai) (`@google/genai`)
- TypeScript

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20+
- [Bun](https://bun.sh/) (used for the lockfile) or npm/yarn/pnpm

### Install

```bash
# using bun
bun install

# or npm
npm install
```

### Environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `GEMINI_API_KEY` | Gemini API key (injected by AI Studio at runtime from user secrets) |
| `APP_URL` | URL where the applet is hosted (injected by AI Studio with the Cloud Run service URL) |

### Run locally

```bash
# dev server (http://localhost:3000)
bun run dev

# production build
bun run build

# start production server
bun run start

# lint
bun run lint
```

## Project structure

```
fernly/
├── app/                # Next.js App Router
│   ├── layout.tsx      # Root layout (fonts, metadata)
│   ├── page.tsx        # Home page (renders the demo)
│   └── globals.css     # Global styles
├── components/
│   ├── demo.tsx        # Client demo wrapping FernlyDashboard
│   └── ui/             # shadcn/ui components
├── lib/
│   └── utils.ts        # `cn` helper (class-variance-authority)
├── public/             # Static assets
├── .env.example        # Example environment variables
├── metadata.json       # AI Studio applet metadata
├── next.config.ts      # Next.js config
├── package.json
├── tsconfig.json
└── README.md
```

### AI Studio applet metadata

`metadata.json` declares the applet for Google AI Studio:

```json
{
  "name": "Fernly",
  "description": "Calm project management workspace with dashboard analytics, drag-and-drop kanban tasks, team calendar, and live appearance customization.",
  "requestFramePermissions": [],
  "majorCapabilities": ["MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API"]
}
```

- `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API` enables server-side access to the Gemini API via the `GEMINI_API_KEY` secret injected by AI Studio.

## Scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `next dev` | Start the dev server |
| `build` | `next build` | Build for production |
| `start` | `next start` | Start the production server |
| `lint` | `eslint .` | Run ESLint |
| `clean` | `next clean` | Clean Next.js cache |

## License

Private project.
