import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ReadinessTrack, StepEntry } from "../content/track";
import { readinessTracks } from "../content/tracks";
import type { Step } from "../content/types";

export type PointStatus = "done" | "na";
export type ProgressMap = Record<string, PointStatus>;
type ProgressByTrack = Record<string, ProgressMap>;

function loadProgress(storageKey: string): ProgressMap {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
    if (!parsed || typeof parsed !== "object") return {};
    const progress: ProgressMap = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (value === "done" || value === "na") progress[key] = value;
    }
    return progress;
  } catch {
    return {};
  }
}

function loadAll(): ProgressByTrack {
  return Object.fromEntries(readinessTracks.map((track) => [track.id, loadProgress(track.storageKey)]));
}

type ProgressContextValue = {
  progress: ProgressByTrack;
  setStatus: (trackId: string, keys: string[], status: PointStatus | null) => void;
  reset: (trackId: string) => void;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressByTrack>(loadAll);

  useEffect(() => {
    try {
      for (const track of readinessTracks) {
        localStorage.setItem(track.storageKey, JSON.stringify(progress[track.id] ?? {}));
      }
    } catch {
      // Without storage, ticks still work until the page is closed.
    }
  }, [progress]);

  const setStatus = useCallback((trackId: string, keys: string[], status: PointStatus | null) => {
    setProgress((current) => {
      const next = { ...current[trackId] };
      for (const key of keys) {
        if (status) next[key] = status;
        else delete next[key];
      }
      return { ...current, [trackId]: next };
    });
  }, []);

  const reset = useCallback(
    (trackId: string) => setProgress((current) => ({ ...current, [trackId]: {} })),
    [],
  );

  const value = useMemo(() => ({ progress, setStatus, reset }), [progress, setStatus, reset]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const value = useContext(ProgressContext);
  if (!value) throw new Error("useProgress must be used inside ProgressProvider");
  return value;
}

export function useTrackProgress(track: ReadinessTrack) {
  const value = useProgress();
  return {
    progress: value.progress[track.id] ?? {},
    setStatus: (keys: string[], status: PointStatus | null) => value.setStatus(track.id, keys, status),
    reset: () => value.reset(track.id),
  };
}

export function pointKey(stepId: string, pointId: string): string {
  return `${stepId}/${pointId}`;
}

export type StepProgress = {
  resolved: number;
  total: number;
  started: boolean;
  complete: boolean;
  skipped: boolean;
};

export function stepProgress(step: Step, progress: ProgressMap): StepProgress {
  let resolved = 0;
  let notApplicable = 0;
  for (const point of step.points) {
    const status = progress[pointKey(step.id, point.id)];
    if (status) resolved += 1;
    if (status === "na") notApplicable += 1;
  }
  const total = step.points.length;
  return {
    resolved,
    total,
    started: resolved > 0,
    complete: resolved === total,
    skipped: notApplicable === total,
  };
}

export function trackProgress(track: ReadinessTrack, progress: ProgressMap): { done: number; total: number } {
  const done = track.steps.filter((entry) => stepProgress(entry.step, progress).complete).length;
  return { done, total: track.steps.length };
}

export function firstOpenStep(track: ReadinessTrack, progress: ProgressMap): StepEntry | undefined {
  return track.steps.find((entry) => !stepProgress(entry.step, progress).complete);
}
