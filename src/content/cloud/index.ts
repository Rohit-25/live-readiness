import { createTrack } from "../track";
import { afterGoLive } from "./after-go-live";
import { beforeGoLive } from "./before-go-live";
import { beforeYouBuild } from "./before-you-build";
import { everyYear } from "./every-year";
import { incident } from "./incident";

export const cloudTrack = createTrack(
  {
    id: "cloud",
    name: "Cloud",
    storageKey: "live-readiness.cloud.v2",
    lead: "Everything a live app needs from the cloud, in the order you would really do it: before you build, before go-live, after go-live, when something goes wrong, and every year.",
  },
  [beforeYouBuild, beforeGoLive, afterGoLive, incident, everyYear],
);
