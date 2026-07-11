"use client";

import type { RecordingMeta } from "@/hooks/useRecordingDB";
import { EmptyState } from "./EmptyState";

function formatDuration(ms: number) {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${String(sec).padStart(2, "0")}`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

interface RecordingListProps {
  recordings: (RecordingMeta & { blob: Blob })[];
  onPlay: (recording: RecordingMeta & { blob: Blob }) => void;
  onDelete: (id: string) => void;
  onDownload: (recording: RecordingMeta & { blob: Blob }) => void;
}

export function RecordingList({ recordings, onPlay, onDelete }: RecordingListProps) {
  if (recordings.length === 0) return <EmptyState />;

  return (
    <div className="space-y-2">
      {recordings.map((rec) => (
        <div key={rec.id} className="card p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <button
              onClick={() => onPlay(rec)}
              className="size-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{background: "rgba(99, 102, 241, 0.1)"}}
            >
              <svg className="size-5" style={{color: "var(--accent)"}} fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
            <div className="min-w-0">
              <p className="font-medium text-sm truncate">{rec.name}</p>
              <div className="flex items-center gap-2 text-xs text-muted mt-0.5">
                {rec.streamerName && <span className="text-accent">{rec.streamerName}</span>}
                {rec.streamerName && <span>·</span>}
                <span>{formatDuration(rec.durationMs)}</span>
                <span>·</span>
                <span>{formatSize(rec.blobSize)}</span>
                <span>·</span>
                <span>{formatDate(rec.createdAt)}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <button
              onClick={() => onDelete(rec.id)}
              className="btn btn-ghost p-2 text-muted hover:text-danger"
              title="Delete"
            >
              <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
