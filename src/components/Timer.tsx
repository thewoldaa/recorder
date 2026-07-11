"use client";

import { useEffect, useState } from "react";

interface TimerProps {
  isRecording: boolean;
  startTime: number;
}

function formatMs(ms: number) {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function Timer({ isRecording, startTime }: TimerProps) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!isRecording) {
      setElapsed(0);
      return;
    }
    const id = setInterval(() => {
      setElapsed(Date.now() - startTime);
    }, 200);
    return () => clearInterval(id);
  }, [isRecording, startTime]);

  return (
    <div className="flex items-center gap-2">
      {isRecording && (
        <span className="size-2.5 rounded-full bg-danger animate-blink" />
      )}
      <span className={`font-mono text-2xl font-bold ${isRecording ? "text-danger" : "text-muted"}`}>
        {formatMs(elapsed || 0)}
      </span>
    </div>
  );
}
