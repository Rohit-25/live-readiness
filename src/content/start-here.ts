import { backendTrack } from "./backend";
import { cloudTrack } from "./cloud";
import { frontendTrack } from "./frontend";
import type { ReadinessTrack, StepEntry } from "./track";
import type { Point } from "./types";

export type TrackPoint = {
  track: ReadinessTrack;
  entry: StepEntry;
  point: Point;
};

export function findPoint(track: ReadinessTrack, pointId: string): TrackPoint | undefined {
  for (const entry of track.steps) {
    const point = entry.step.points.find((item) => item.id === pointId);
    if (point) return { track, entry, point };
  }
  return undefined;
}

const picks: [ReadinessTrack, string[]][] = [
  [frontendTrack, ["nothing-secret-shipped", "error-tracking"]],
  [backendTrack, ["proven-sign-in", "deny-by-default", "rate-limits"]],
  [
    cloudTrack,
    [
      "two-factor",
      "secret-store",
      "database-private-endpoint",
      "restore-tested",
      "rollback",
      "down-alert",
      "spending-alert",
    ],
  ],
];

export const startHere: TrackPoint[] = picks.flatMap(([track, ids]) =>
  ids.flatMap((id) => {
    const found = findPoint(track, id);
    return found ? [found] : [];
  }),
);
