import type { Stage, Step } from "./types";

export type StepEntry = {
  step: Step;
  stage: Stage;
  index: number;
};

export type StepGroup = {
  name?: string;
  entries: StepEntry[];
};

export type ReadinessTrack = {
  id: string;
  name: string;
  path: string;
  lead: string;
  storageKey: string;
  stages: Stage[];
  steps: StepEntry[];
  stageEntries: { stage: Stage; entries: StepEntry[]; groups: StepGroup[] }[];
  pointCount: number;
};

function groupEntries(entries: StepEntry[]): StepGroup[] {
  const groups: StepGroup[] = [];
  for (const entry of entries) {
    const last = groups[groups.length - 1];
    if (last && last.name === entry.step.group) last.entries.push(entry);
    else groups.push({ name: entry.step.group, entries: [entry] });
  }
  return groups;
}

export function createTrack(
  meta: Pick<ReadinessTrack, "id" | "name" | "lead" | "storageKey">,
  stages: Stage[],
): ReadinessTrack {
  const steps = stages
    .flatMap((stage) => stage.steps.map((step) => ({ step, stage })))
    .map((entry, index) => ({ ...entry, index }));
  const stageEntries = stages.map((stage) => {
    const entries = steps.filter((entry) => entry.stage === stage);
    return { stage, entries, groups: groupEntries(entries) };
  });
  const pointCount = steps.reduce((total, entry) => total + entry.step.points.length, 0);
  return { ...meta, path: `/${meta.id}`, stages, steps, stageEntries, pointCount };
}

export function findStep(track: ReadinessTrack, id: string): StepEntry | undefined {
  return track.steps.find((entry) => entry.step.id === id);
}
