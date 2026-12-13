import type { Stage } from "../types";
import { accessSteps } from "./while-you-build-access";
import { apiSteps } from "./while-you-build-api";
import { dataSteps } from "./while-you-build-data";
import { workSteps } from "./while-you-build-work";

export const whileYouBuild: Stage = {
  id: "while-you-build",
  label: "While you build",
  title: "Build it safely",
  intro:
    "Now you build. These are the things every backend needs, grouped by what they protect: who gets in and what they may do, what the API accepts, the data itself, and the work that happens outside a request.",
  steps: [...accessSteps, ...apiSteps, ...dataSteps, ...workSteps],
};
