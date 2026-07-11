# UI Improvement Prompt for AI Designer

## About This App
Record is a browser-based screen recorder. Users click "Start Recording", select which screen/tab to share, record with optional microphone audio, then preview and download the video. Everything is client-side—no uploads, no server.

## Tone & Vibe
Clean, minimal, dark-mode-first. Professional but friendly. Think Loom + OBS Studio had a minimal baby. Should feel trustworthy (all data stays local).

## Visual References
- Loom recording UI (the inline video preview after recording)
- ScreenRec (minimal overlay)
- macOS QuickTime Player (the clean timer and recording dot)

## Pages That Need Design

### 1. Home Page — Three States

**State A: Idle** (before recording)
- Large centered "Start Recording" button
- Small caption: "Browser will ask you to select which screen/tab to share"
- Timer showing 0:00
- Clean, uncluttered, the button should be the hero

**State B: Recording** (actively recording)
- Timer counting up with blinking red dot
- Red "Stop" button
- Ghost "Cancel" button
- Maybe a small indicator/settings bar

**State C: Preview** (after stopping)
- Video player with native controls
- Editable filename input
- Duration label
- "Download" button (primary) + "Record New" button (ghost)
- Should feel like "success" state

### 2. History Page
- List of recording cards, each showing:
  - Play button (icon)
  - Title
  - Duration | Size | Date
  - Delete button (trash icon)
  - Empty state when no recordings

### 3. Modal Overlay (playback from history)
- Dark backdrop
- Card with video player
- Close button

## Constraints
- Must remain functional React/Next.js—animations are fine, but no breaking changes
- All styling stays in globals.css using CSS custom properties (no Tailwind migration)
- Dark theme only
- Mobile responsive (stack vertically on small screens)
- Keep the same HTML structure and component props—only change CSS and layout

## What I Need From You
Write new/additional CSS in `globals.css` (or suggest new variables/patterns) that makes the app look polished. Focus on:
1. Button hover/press micro-interactions
2. Card depth (subtle shadows or borders)
3. Typography refinement (letter-spacing, line-height polish)
4. Spacing consistency
5. Timer font styling
6. Empty state illustration or icon refinement
7. Transitions between states
8. Recording indicator animation
