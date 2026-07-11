"use client";

import { useState, useEffect, useRef } from "react";

interface PreviewProps {
  url: string;
  name: string;
  streamerName: string;
  durationMs: number;
  onDownload: (name: string) => void;
  onNew: () => void;
}

function formatDuration(ms: number) {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${String(sec).padStart(2, "0")}`;
}

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function Preview({ url, name: initialName, streamerName, durationMs, onDownload, onNew }: PreviewProps) {
  const [name, setName] = useState(initialName);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    return () => URL.revokeObjectURL(url);
  }, [url]);

  return (
    <div className="card p-6 w-full">
      <video
        ref={videoRef}
        src={url}
        controls
        className="w-full rounded-lg bg-black max-h-80"
      />
      <div className="flex items-center justify-between mt-4 gap-3 flex-wrap">
        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-transparent border text-sm"
              style={{
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "0.375rem 0.75rem",
                outline: "none",
              }}
            />
            <span className="text-muted text-sm">{formatDuration(durationMs)}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted">
            <span className="text-accent">{streamerName}</span>
            <span>·</span>
            <span>720p</span>
            <span>·</span>
            <span>~{formatSize(Math.round(durationMs / 60000) * 2 * 1024 * 1024)} estimated</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn btn-primary" onClick={() => onDownload(name)}>
            <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Download
          </button>
          <button className="btn btn-ghost" onClick={onNew}>Record New</button>
        </div>
      </div>
    </div>
  );
}
