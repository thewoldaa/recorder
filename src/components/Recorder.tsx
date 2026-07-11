"use client";

import { useState, useCallback, useRef } from "react";
import { useRecorder } from "@/hooks/useRecorder";
import { useRecordingDB } from "@/hooks/useRecordingDB";
import { Timer } from "./Timer";
import { Preview } from "./Preview";

type Phase = "idle" | "recording" | "preview";

export function Recorder() {
  const { isRecording, error, startRecording, stopRecording, cancelRecording } = useRecorder();
  const { saveRecording } = useRecordingDB();
  const [phase, setPhase] = useState<Phase>("idle");
  const [preview, setPreview] = useState<{ url: string; durationMs: number } | null>(null);
  const [startTime, setStartTime] = useState(0);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [saved, setSaved] = useState(false);

  const handleStart = useCallback(async () => {
    setPreview(null);
    setBlob(null);
    setSaved(false);
    setStartTime(Date.now());
    await startRecording();
    setPhase("recording");
  }, [startRecording]);

  const handleStop = useCallback(() => {
    const result = stopRecording();
    if (result) {
      setBlob(result.blob);
      setPreview({ url: result.url, durationMs: result.durationMs });
      setPhase("preview");
    }
  }, [stopRecording]);

  const handleCancel = useCallback(() => {
    cancelRecording();
    setPhase("idle");
    setStartTime(0);
  }, [cancelRecording]);

  const handleDownload = useCallback(
    async (name: string) => {
      if (!blob || !preview) return;
      const a = document.createElement("a");
      a.href = preview.url;
      a.download = `${name || "recording"}.webm`;
      a.click();
      if (!saved) {
        const meta = {
          id: crypto.randomUUID(),
          name: name || "Untitled",
          durationMs: preview.durationMs,
          createdAt: new Date().toISOString(),
          blobSize: blob.size,
        };
        await saveRecording(meta, blob);
        setSaved(true);
      }
    },
    [blob, preview, saveRecording, saved]
  );

  const handleNew = useCallback(() => {
    setPhase("idle");
    setPreview(null);
    setBlob(null);
    setSaved(false);
    setStartTime(0);
  }, []);

  return (
    <div className="container-narrow py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">Record</h1>
        <p className="text-muted text-sm mt-1">Capture your screen with audio</p>
      </div>

      <div className="card p-8 flex flex-col items-center gap-6">
        <Timer isRecording={phase === "recording"} startTime={startTime} />

        {error && (
          <div
            className="text-sm w-full text-center px-4 py-2 rounded-lg"
            style={{background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.2)", color: "var(--danger)"}}
          >
            {error}
          </div>
        )}

        {phase === "idle" && (
          <div className="flex flex-col items-center gap-4">
            <button
              onClick={handleStart}
              className="btn btn-primary px-8 py-3 text-base gap-2"
            >
              <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
              </svg>
              Start Recording
            </button>
            <p className="text-xs text-muted">
              Browser will ask you to select which screen/tab to share
            </p>
          </div>
        )}

        {phase === "recording" && (
          <div className="flex items-center gap-3">
            <button onClick={handleStop} className="btn btn-danger px-6 py-2.5 text-base">
              <span className="size-2.5 rounded-full bg-white" />
              Stop Recording
            </button>
            <button onClick={handleCancel} className="btn btn-ghost py-2.5">
              Cancel
            </button>
          </div>
        )}

        {phase === "preview" && preview && (
          <Preview
            url={preview.url}
            name={`Recording ${new Date().toLocaleDateString("en-CA")}`}
            durationMs={preview.durationMs}
            onDownload={handleDownload}
            onNew={handleNew}
          />
        )}
      </div>
    </div>
  );
}
