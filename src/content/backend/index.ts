import { createTrack } from "../track";
import { afterGoLive } from "./after-go-live";
import { beforeGoLive } from "./before-go-live";
import { beforeYouBuild } from "./before-you-build";
import { everyYear } from "./every-year";
import { incident } from "./incident";
import { whileYouBuild } from "./while-you-build";

export const backendTrack = createTrack(
  {
    id: "backend",
    name: "Backend",
    storageKey: "live-readiness.backend.v1",
    lead: "Everything a live app needs behind its API, in the order you would really do it: before you build, while you build, before go-live, after go-live, when something goes wrong, and every year.",
  },
  [beforeYouBuild, whileYouBuild, beforeGoLive, afterGoLive, incident, everyYear],
);
