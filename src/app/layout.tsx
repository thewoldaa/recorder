import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Record — Screen Recorder",
  description: "Record your screen with audio directly in the browser. Free, no uploads, everything stays on your device.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <nav className="border-b" style={{borderColor: "var(--border)"}}>
          <div className="container flex items-center justify-between py-3">
            <a href="/" className="font-bold text-lg">Record</a>
            <a href="/history" className="text-sm" style={{color: "var(--text-muted)"}}>
              History
            </a>
          </div>
        </nav>
        <main className="flex-1">{children}</main>
        <footer className="py-6 text-center text-xs" style={{color: "var(--text-muted)"}}>
          <p>Recordings stay on your device. Nothing is uploaded.</p>
        </footer>
      </body>
    </html>
  );
}
