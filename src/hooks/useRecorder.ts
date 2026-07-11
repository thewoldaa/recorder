"use client";

import { useRef, useState, useCallback } from "react";

const MAX_DURATION_MS = 60 * 60 * 1000; // 1 hour
const BITS_PER_SECOND = 2_500_000; // 2.5 Mbps compression
const TARGET_WIDTH = 1280;
const TARGET_HEIGHT = 720;

export interface RecordingResult {
  blob: Blob;
  url: string;
  durationMs: number;
}

interface UseRecorderReturn {
  isRecording: boolean;
  stream: MediaStream | null;
  error: string | null;
  startRecording: () => Promise<void>;
  stopRecording: () => RecordingResult | null;
  cancelRecording: () => void;
}

export function useRecorder(): UseRecorderReturn {
  const [isRecording, setIsRecording] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startTimeRef = useRef(0);
  const localStreamRef = useRef<MediaStream | null>(null);
  const maxDurationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onMaxDurationRef = useRef<(() => void) | null>(null);

  const startRecording = useCallback(async () => {
    try {
      setError(null);
      chunksRef.current = [];

      const screen = await navigator.mediaDevices.getDisplayMedia({
        video: {
          width: { max: TARGET_WIDTH },
          height: { max: TARGET_HEIGHT },
          frameRate: { ideal: 30 },
        },
        audio: true,
      });

      let audio: MediaStream | null = null;
      try {
        audio = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true },
        });
      } catch {
      }

      const tracks = [...screen.getVideoTracks()];
      if (audio) tracks.push(...audio.getAudioTracks());

      const combined = new MediaStream(tracks);
      localStreamRef.current = combined;
      setStream(combined);

      const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9,opus")
        ? "video/webm;codecs=vp9,opus"
        : "video/webm";

      const recorder = new MediaRecorder(combined, {
        mimeType,
        videoBitsPerSecond: BITS_PER_SECOND,
      });
      recorderRef.current = recorder;
      startTimeRef.current = Date.now();

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        if (maxDurationTimerRef.current) {
          clearTimeout(maxDurationTimerRef.current);
          maxDurationTimerRef.current = null;
        }
        const tracks = localStreamRef.current?.getTracks() || [];
        tracks.forEach((t) => t.stop());
        localStreamRef.current = null;
        setStream(null);
        setIsRecording(false);
      };

      recorder.start(1000);
      setIsRecording(true);

      // auto-stop at 1 hour
      maxDurationTimerRef.current = setTimeout(() => {
        if (recorder.state !== "inactive") {
          onMaxDurationRef.current?.();
          recorder.stop();
        }
      }, MAX_DURATION_MS);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to start recording";
      setError(msg);
    }
  }, []);

  const stopRecording = useCallback((): RecordingResult | null => {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
      const durationMs = Date.now() - startTimeRef.current;
      const blob = new Blob(chunksRef.current, { type: recorderRef.current.mimeType });
      const url = URL.createObjectURL(blob);
      setIsRecording(false);
      return { blob, url, durationMs };
    }
    return null;
  }, []);

  const cancelRecording = useCallback(() => {
    if (maxDurationTimerRef.current) {
      clearTimeout(maxDurationTimerRef.current);
      maxDurationTimerRef.current = null;
    }
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.onstop = null;
      recorderRef.current.stop();
    }
    localStreamRef.current?.getTracks().forEach((t) => t.stop());
    localStreamRef.current = null;
    setStream(null);
    setIsRecording(false);
  }, []);

  return { isRecording, stream, error, startRecording, stopRecording, cancelRecording };
}
