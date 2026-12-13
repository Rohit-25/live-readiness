import type { StepProgress } from "../state/progress";
import { CheckIcon } from "./Icons";

export function StepMarker({ number, state }: { number: number; state: StepProgress }) {
  if (state.skipped) {
    return (
      <span className="marker marker--skipped">
        <span aria-hidden="true">–</span>
        <span className="visually-hidden">Does not apply.</span>
      </span>
    );
  }
  if (state.complete) {
    return (
      <span className="marker marker--done">
        <CheckIcon />
        <span className="visually-hidden">Done.</span>
      </span>
    );
  }
  return <span className={`marker${state.started ? " marker--started" : ""}`}>{number}</span>;
}
