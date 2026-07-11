"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useRecordingDB, type RecordingMeta } from "@/hooks/useRecordingDB";
import { RecordingList } from "@/components/RecordingList";

export default function HistoryPage() {
  const { getRecordings, deleteRecording } = useRecordingDB();
  const [recordings, setRecordings] = useState<(RecordingMeta & { blob: Blob })[]>([]);
  const [playing, setPlaying] = useState<(RecordingMeta & { blob: Blob }) | null>(null);
  const [filterStreamer, setFilterStreamer] = useState("");

  const load = useCallback(async () => {
    const list = await getRecordings();
    setRecordings(list);
  }, [getRecordings]);

  useEffect(() => {
    load();
  }, [load]);

  const streamers = useMemo(() => {
    const set = new Set<string>();
    recordings.forEach((r) => { if (r.streamerName) set.add(r.streamerName); });
    return Array.from(set).sort();
  }, [recordings]);

  const filtered = useMemo(() => {
    if (!filterStreamer) return recordings;
    return recordings.filter((r) => r.streamerName === filterStreamer);
  }, [recordings, filterStreamer]);

  const handlePlay = useCallback(
    (rec: RecordingMeta & { blob: Blob }) => {
      setPlaying(rec);
    },
    []
  );

  const handleDelete = useCallback(
    async (id: string) => {
      await deleteRecording(id);
      setPlaying((prev) => (prev?.id === id ? null : prev));
      load();
    },
    [deleteRecording, load]
  );

  const handleDownload = useCallback(
    (rec: RecordingMeta & { blob: Blob }) => {
      const url = URL.createObjectURL(rec.blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${rec.name}.webm`;
      a.click();
      URL.revokeObjectURL(url);
    },
    []
  );

  const stats = useMemo(() => {
    const total = recordings.length;
    const totalSize = recordings.reduce((acc, r) => acc + r.blobSize, 0);
    const totalDuration = recordings.reduce((acc, r) => acc + r.durationMs, 0);
    const uniqueStreamers = streamers.length;
    return { total, totalSize, totalDuration, uniqueStreamers };
  }, [recordings, streamers]);

  return (
    <div className="container py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">History</h1>
        <p className="text-muted text-sm mt-1">All recordings stored in this browser</p>

        <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-muted">
          <span>{stats.total} recordings</span>
          <span>·</span>
          <span>{stats.uniqueStreamers} streamers</span>
          <span>·</span>
          <span>{formatSize(stats.totalSize)} total</span>
          <span>·</span>
          <span>{formatDuration(stats.totalDuration)} total recorded</span>
        </div>
      </div>

      {streamers.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <button
            onClick={() => setFilterStreamer("")}
            className={`btn text-xs px-3 py-1.5 ${!filterStreamer ? "btn-primary" : "btn-ghost"}`}
          >
            All
          </button>
          {streamers.map((s) => (
            <button
              key={s}
              onClick={() => setFilterStreamer(s)}
              className={`btn text-xs px-3 py-1.5 ${filterStreamer === s ? "btn-primary" : "btn-ghost"}`}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <RecordingList
        recordings={filtered}
        onPlay={handlePlay}
        onDelete={handleDelete}
        onDownload={handleDownload}
      />

      {playing && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="card p-4 max-w-2xl w-full">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <h3 className="font-medium text-sm">{playing.name}</h3>
                {playing.streamerName && (
                  <span className="text-xs text-accent">({playing.streamerName})</span>
                )}
              </div>
              <button
                onClick={() => setPlaying(null)}
                className="btn btn-ghost p-1.5"
              >
                <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <video
              src={URL.createObjectURL(playing.blob)}
              controls
              autoPlay
              className="w-full rounded-lg bg-black max-h-80"
            />
          </div>
        </div>
      )}
    </div>
  );
}

function formatDuration(ms: number) {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const h = Math.floor(m / 60);
  const sec = s % 60;
  const min = m % 60;
  if (h > 0) return `${h}h ${min}m`;
  if (m > 0) return `${m}m ${sec}s`;
  return `${sec}s`;
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}
