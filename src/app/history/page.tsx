"use client";

import { useState, useEffect, useCallback } from "react";
import { useRecordingDB, type RecordingMeta } from "@/hooks/useRecordingDB";
import { RecordingList } from "@/components/RecordingList";

export default function HistoryPage() {
  const { getRecordings, deleteRecording } = useRecordingDB();
  const [recordings, setRecordings] = useState<(RecordingMeta & { blob: Blob })[]>([]);
  const [playing, setPlaying] = useState<(RecordingMeta & { blob: Blob }) | null>(null);

  const load = useCallback(async () => {
    const list = await getRecordings();
    setRecordings(list);
  }, [getRecordings]);

  useEffect(() => {
    load();
  }, [load]);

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

  return (
    <div className="container py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">History</h1>
        <p className="text-muted text-sm mt-1">All your recordings stored in this browser</p>
      </div>

      <RecordingList
        recordings={recordings}
        onPlay={handlePlay}
        onDelete={handleDelete}
        onDownload={handleDownload}
      />

      {playing && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="card p-4 max-w-2xl w-full">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-sm">{playing.name}</h3>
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
