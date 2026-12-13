import { useSyncExternalStore } from "react";
import type { CloudServices } from "../content/types";

export type Theme = "light" | "dark";
export type CloudChoice = keyof CloudServices | "all";
export type LastStep = { trackId: string; stepId: string };

const themeKey = "live-readiness.theme";
const cloudKey = "live-readiness.cloud-provider";
const lastStepKey = "live-readiness.last-step";
const cloudChoices: readonly string[] = ["all", "azure", "aws", "gcp"];
const themeColors: Record<Theme, string> = { light: "#fafafa", dark: "#0a0a0b" };

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Without storage, the choice lasts until the page is closed.
  }
}

function readLastStep(): LastStep | null {
  try {
    const parsed: unknown = JSON.parse(read(lastStepKey) ?? "null");
    if (parsed && typeof parsed === "object") {
      const { trackId, stepId } = parsed as Record<string, unknown>;
      if (typeof trackId === "string" && typeof stepId === "string") return { trackId, stepId };
    }
  } catch {
    // A damaged value is ignored.
  }
  return null;
}

const savedCloud = read(cloudKey);

let state = {
  theme: (document.documentElement.dataset.theme === "dark" ? "dark" : "light") as Theme,
  cloud: (savedCloud && cloudChoices.includes(savedCloud) ? savedCloud : null) as CloudChoice | null,
  lastStep: readLastStep(),
};

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function update(next: Partial<typeof state>) {
  state = { ...state, ...next };
  if (next.theme) {
    document.documentElement.dataset.theme = next.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[next.theme]);
  }
  for (const listener of listeners) listener();
}

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
  if (!read(themeKey)) update({ theme: event.matches ? "dark" : "light" });
});

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, () => state.theme);
  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    write(themeKey, next);
    const apply = () => update({ theme: next });
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !calm) document.startViewTransition(apply);
    else apply();
  }
  return { theme, toggleTheme };
}

export function useCloudChoice() {
  const cloud = useSyncExternalStore(subscribe, () => state.cloud);
  function setCloud(choice: CloudChoice) {
    write(cloudKey, choice);
    update({ cloud: choice });
  }
  return { cloud, setCloud };
}

export function useLastStep(): LastStep | null {
  return useSyncExternalStore(subscribe, () => state.lastStep);
}

export function rememberStep(trackId: string, stepId: string) {
  if (state.lastStep?.trackId === trackId && state.lastStep.stepId === stepId) return;
  write(lastStepKey, JSON.stringify({ trackId, stepId }));
  update({ lastStep: { trackId, stepId } });
}
