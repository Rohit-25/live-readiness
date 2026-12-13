import type { Stage } from "../types";
import { screenSteps } from "./while-you-build-screens";
import { securitySteps } from "./while-you-build-security";
import { userSteps } from "./while-you-build-users";

export const whileYouBuild: Stage = {
  id: "while-you-build",
  label: "While you build",
  title: "Build every screen right",
  intro:
    "Now you build. These are the things every screen needs, grouped by what they protect: the screens themselves, the data, security and sign-in, and the people using the app.",
  steps: [...screenSteps, ...securitySteps, ...userSteps],
};
