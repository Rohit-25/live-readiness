import { createTrack } from "../track";
import { afterGoLive } from "./after-go-live";
import { beforeGoLive } from "./before-go-live";
import { beforeYouBuild } from "./before-you-build";
import { everyYear } from "./every-year";
import { whileYouBuild } from "./while-you-build";

export const frontendTrack = createTrack(
  {
    id: "frontend",
    name: "Frontend",
    storageKey: "live-readiness.frontend.v1",
    lead: "Everything a live app needs in the browser, in the order you would really do it: before you build, while you build, before go-live, after go-live, and every year.",
  },
  [beforeYouBuild, whileYouBuild, beforeGoLive, afterGoLive, everyYear],
);
