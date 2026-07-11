# Design System — Record (Screen Recorder Web App)

## Tech Stack
- Next.js 16 App Router
- Client-side only (no API routes)
- CSS custom properties (no Tailwind, no external CSS framework)

## Current Styles

### Colors (CSS Variables in `globals.css`)
```
--bg: #0a0a0f (dark background)
--surface: #14141a (card/surface)
--border: #27272a
--text: #e4e4e7
--text-muted: #71717a
--accent: #6366f1 (indigo)
--accent-hover: #818cf8
--danger: #ef4444 (red)
--danger-hover: #f87171
```

### Typography
- Font: system-ui stack
- Scale: xs(0.75rem), sm(0.875rem), base(1rem), lg(1.125rem), xl(1.25rem), 2xl(1.5rem), 3xl(1.875rem)
- Weights: medium(500), semibold(600), bold(700)

### Components
```
.card        - surface bg, border, rounded-lg
.btn         - inline-flex, 0.625rem 1.25rem padding, rounded-lg
.btn-primary - accent bg, white text
.btn-danger  - red bg, white text
.btn-ghost   - transparent, muted text
```

### Layout
- `container` = max-width 960px
- `container-narrow` = max-width 640px
- Footer: centered text, "Recordings stay on your device. Nothing is uploaded."

## Pages
1. **Home** (`/`) — Recorder component
   - Center: timer display → Start button → Stop button → Preview with video + download
2. **History** (`/history`) — RecordingList component
   - List cards → click play opens modal overlay with video player

## Component Tree
```
layout.tsx
├── Recorder.tsx (home page)
│   ├── Timer.tsx
│   └── Preview.tsx
└── RecordingList.tsx (history page)
    ├── EmptyState.tsx
    └── Modal overlay for playing video
```
