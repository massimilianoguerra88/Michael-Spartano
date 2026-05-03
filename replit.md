# Overview

This is a personal portfolio/artist website for **Michael Spartano**, an Italian artist whose work spans visual arts, non-dualism practice, music, and education. The site is built as a full-stack TypeScript application with a React frontend and Express backend. It's primarily a content-driven, multi-page website with smooth page transitions and an elegant, minimalist design aesthetic.

The live published site is at **www.michaelspartano.it** and is deployed from a separate Replit project. This project is kept in sync with that deployment via GitHub (`massimilianoguerra88/Michael-Spartano`). To sync: fetch the latest commit SHA from the GitHub API and download files via raw.githubusercontent.com.

## User Preferences

Preferred communication style: Simple, everyday language (Italian preferred).

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing library)
- **Styling**: Tailwind CSS v4 with CSS variables for theming, using shadcn/ui component library (new-york style)
- **Animations**: Framer Motion for page transitions and element animations
- **State Management**: TanStack React Query for server state
- **i18n**: Custom i18n system in `client/src/i18n/` — `it.ts` and `en.ts` translation objects, `useT.ts` hook, `renderLines.tsx` helper. Language context in `client/src/contexts/LanguageContext.tsx` with `useLang()` hook and `LanguageProvider`. IT/EN toggle in Navigation.
- **Component Library**: Full shadcn/ui component set installed with Radix UI primitives
- **Build Tool**: Vite with React plugin, Tailwind CSS Vite plugin, and custom Replit plugins

Path aliases: `@/` → `client/src/`, `@shared/` → `shared/`, `@assets/` → `attached_assets/`.

### Backend Architecture
- **Framework**: Express 5 on Node.js with TypeScript (tsx for development)
- **Development**: Vite dev server middleware integrated with Express for HMR
- **Production**: Static file serving from `dist/public` with SPA fallback

### Navigation Structure
The site has a hierarchical navigation with nested sub-menus and IT/EN language toggle:
- Home
- Opere → Performance (Dal Due all'Uno, Parole Cadute, Sei Senza Volto), Disegni, Poesie, Oggetti, Land Art
- Pratica → Non-Dualismo (Sessione individuale, Seminario, Meditazione), Arte (Il Fiore della Vita, Corpo Natura, Tracce di fango, Dipingere Naturalmente, Stone balancing), Musica
- Educazione
- Spazio Sorgente
- Contatti
- **News** → La voce della natura (event page)
- IT | EN (language toggle)

### Key Files
- `client/src/App.tsx` — routing, LanguageProvider wraps QueryClientProvider
- `client/src/components/Navigation.tsx` — full nav with dropdowns, mobile overlay, IT/EN toggle
- `client/src/contexts/LanguageContext.tsx` — language state (useLang hook)
- `client/src/i18n/it.ts`, `en.ts` — translation strings for all pages
- `client/src/i18n/useT.ts` — returns correct translation object based on lang
- `client/src/pages/News.tsx` — news listing page
- `client/src/pages/news/LaVoceDellaNatura.tsx` — event detail page
- `attached_assets/Locandina_1775767650957.png` — event poster for "La voce della natura"

### Data Storage
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: `shared/schema.ts` — currently only a `users` table
- **Storage Pattern**: `IStorage` interface in `server/storage.ts` with `MemStorage` in-memory implementation

## External Dependencies

- **Fonts**: Google Fonts (Cormorant Garamond, Raleway) loaded via CDN
- **Replit Plugins**: `@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, `@replit/vite-plugin-dev-banner` (dev only)
