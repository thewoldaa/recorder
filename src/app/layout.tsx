import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stream Recorder — Record & Track Streamer Sessions",
  description: "Record streamer sessions at 720p. Auto-download, auto-track, max 1 hour per session. All data stays on your device.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <nav className="border-b" style={{borderColor: "var(--border)"}}>
          <div className="container flex items-center justify-between py-3">
            <a href="/" className="font-bold text-lg">Stream Recorder</a>
            <a href="/history" className="text-sm" style={{color: "var(--text-muted)"}}>
              History
            </a>
          </div>
        </nav>
        <main className="flex-1">{children}</main>
        <footer className="py-6 text-center text-xs" style={{color: "var(--text-muted)"}}>
          <p>720p · 2.5 Mbps · 1-hour limit · All local, nothing uploaded</p>
        </footer>
      </body>
    </html>
  );
}
