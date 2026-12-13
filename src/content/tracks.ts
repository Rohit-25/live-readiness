import { backendTrack } from "./backend";
import { cloudTrack } from "./cloud";
import { frontendTrack } from "./frontend";
import type { ReadinessTrack } from "./track";

export type TrackId = "frontend" | "backend" | "cloud";

export type TrackCard = {
  id: TrackId;
  name: string;
  description: string;
  track?: ReadinessTrack;
};

export const tracks: TrackCard[] = [
  {
    id: "frontend",
    name: "Frontend",
    description:
      "What runs in the user's browser: every screen state, security, sign-in, accessibility, speed, privacy, releases, and proof.",
    track: frontendTrack,
  },
  {
    id: "backend",
    name: "Backend",
    description:
      "The logic behind every request: sign-in, permissions, client separation, the API, data, background work, incidents, and proof.",
    track: backendTrack,
  },
  {
    id: "cloud",
    name: "Cloud",
    description:
      "Where the app runs: ownership, access, compute, frontend hosting, data, releases, reliability, monitoring, incidents, and proof.",
    track: cloudTrack,
  },
];

export const readinessTracks = tracks.flatMap((card) => (card.track ? [card.track] : []));
