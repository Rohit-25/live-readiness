import { appSteps } from "./before-go-live-app";
import { dataSteps } from "./before-go-live-data";
import { foundationSteps } from "./before-go-live-foundation";
import { launchSteps } from "./before-go-live-launch";
import type { Stage } from "../types";

export const beforeGoLive: Stage = {
  id: "before-go-live",
  label: "Before go-live",
  title: "Set it up safely",
  intro:
    "Now you build. Add each piece in the order you would really create it, and secure it as you go: first the foundation, then the app and its data, then everything needed to launch.",
  steps: [...foundationSteps, ...appSteps, ...dataSteps, ...launchSteps],
};
