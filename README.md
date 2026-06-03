# Handshake 🤝

**AI-Native Networking & CRM for the Modern Professional**

[![Live App](https://img.shields.io/badge/Live-App-8b5cf6?style=for-the-badge)](https://handshake-orcin.vercel.app/)

Handshake is a high-performance, AI-native CRM designed to bridge the gap between physical networking and digital relationship management. Built for speed and intelligence, it transforms how you scan, search, and engage with your professional network.

---

## ✨ Key Features

### 🧠 AI-Native Hybrid Search
Search your network using natural language. Our hybrid search system combines **Semantic Vector Similarity** (OpenAI Embeddings) with **Structured SQL Filtering**.
- Search by intent: *"investors I met in London interested in biotech"*
- Filter by dynamic categories: Company, Conference, and custom Tags.
- Powered by `pgvector` for lightning-fast similarity calculations.

### 📸 Intelligent Business Card Scanning
Scan business cards in seconds. Our AI-driven extraction engine automatically:
- Identifies names, emails, phones, and job titles.
- **Auto-Duplicate Detection**: Smarter merging logic that appends notes and updates fields if a contact already exists.
- Captures context: Automatically tags where you met and what you talked about.

### ✉️ AI-Powered Outreach
Generate personalized follow-up emails in one click. The AI analyzes your meeting notes and contact details to draft high-context, professional emails that actually get replies.

### 📱 Mobile-First Digital Business Card
Your personal digital card is always ready. Share your profile via email or SMS instantly, and let others save your details without needing an app.

### 🔒 Privacy & Persistence
- **Secure Authentication**: Google Auth integration for seamless, secure access.
- **Robust Storage**: Built on Supabase for enterprise-grade data persistence.
- **Real-time Updates**: Instant syncing across all your devices.

---

## 🎨 Design System

A cinematic, space-travel–inspired aesthetic: pure-black canvas, monochrome high-contrast UI, and a "liquid glass" surface language — everything floats, blurs, and glows from the glass edges rather than from color fills.

- **Liquid glass** — two reusable utilities, `.liquid-glass` (subtle, 4px blur) and `.liquid-glass-strong` (50px blur, for primary CTAs), each with a masked gradient-border ring and inset highlight. Defined in [`globals.css`](src/app/globals.css).
- **Typography** — editorial **Instrument Serif** (italic) headings paired with **Barlow** body text.
- **Procedural background** — a dependency-free WebGL fragment shader ([`ShaderBackground.tsx`](src/components/shared/ShaderBackground.tsx)) renders a slow, domain-warped purple→indigo→blue nebula. It loops seamlessly (it's generated from a time uniform, not a video), renders at reduced resolution + blur for performance, and honors `prefers-reduced-motion`.
- **Launch splash** — a server-rendered branded splash ([`SplashScreen.tsx`](src/components/shared/SplashScreen.tsx)) paints instantly over the PWA cold-start black screen, then fades out.
- **Shape language** — pills and capsules throughout; softly rounded glass cards.

## 🏷️ White-Labeling

All brand strings and the logo are centralized in [`src/lib/brand.ts`](src/lib/brand.ts) and overridable at build time via environment variables — no component edits required:

| Env var | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_BRAND_NAME` | `Handshake` | Short product name |
| `NEXT_PUBLIC_BRAND_APP_NAME` | `Handshake AI CRM` | Full title (metadata + manifest) |
| `NEXT_PUBLIC_BRAND_TAGLINE` | `AI-Powered Networking CRM` | Tagline under the logo |
| `NEXT_PUBLIC_BRAND_DESCRIPTION` | *(CRM description)* | Metadata / manifest description |
| `NEXT_PUBLIC_BRAND_LOGO` | `/logo.svg` | Logo mark (under `/public`) |
| `NEXT_PUBLIC_BRAND_EXPORT_PREFIX` | `contacts` | Exported file-name prefix |
| `NEXT_PUBLIC_BRAND_EXAMPLE_EVENT` | `the conference` | Placeholder example text |

The logo itself is a thin white-stroke handshake mark ([`/public/logo.svg`](public/logo.svg)), matched by the app/PWA icon ([`/public/icon.svg`](public/icon.svg)).

---

## 🛠️ Getting Started

```bash
npm install
npm run dev      # start the dev server (http://localhost:3000)
npm run build    # production build
```

Configure your environment in `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
OPENAI_API_KEY=...
```

---

## 🚀 Live Demo
Experience the future of networking at:  
**[handshake-orcin.vercel.app](https://handshake-orcin.vercel.app/)**

---

*Built with Next.js 16, React 19, Supabase, OpenAI, and Tailwind CSS v4.*
