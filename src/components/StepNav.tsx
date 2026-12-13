import { useState } from "react";
import { NavLink } from "react-router-dom";
import type { ReadinessTrack } from "../content/track";
import { stepProgress, useTrackProgress } from "../state/progress";
import { ChevronDownIcon } from "./Icons";
import { ProgressRing } from "./ProgressRing";
import { StepMarker } from "./StepMarker";

type StepNavProps = {
  track: ReadinessTrack;
  currentStageId: string;
  idPrefix: string;
  onNavigate?: () => void;
};

export function StepNav({ track, currentStageId, idPrefix, onNavigate }: StepNavProps) {
  const { progress } = useTrackProgress(track);
  const [openStages, setOpenStages] = useState<ReadonlySet<string>>(() => new Set([currentStageId]));

  function toggleStage(stageId: string) {
    setOpenStages((current) => {
      const next = new Set(current);
      if (next.has(stageId)) next.delete(stageId);
      else next.add(stageId);
      return next;
    });
  }

  return (
    <nav className="stepnav" aria-label={`${track.name} steps`}>
      {track.stageEntries.map(({ stage, entries, groups }, stageIndex) => {
        const done = entries.filter((entry) => stepProgress(entry.step, progress).complete).length;
        const open = openStages.has(stage.id);
        const listId = `${idPrefix}-stage-${stage.id}`;
        return (
          <div key={stage.id} className={`stepnav-stage${stage.id === currentStageId ? " is-current" : ""}`}>
            <button
              type="button"
              className="stepnav-head"
              aria-expanded={open}
              aria-controls={listId}
              onClick={() => toggleStage(stage.id)}
            >
              <ProgressRing value={done} max={entries.length} />
              <span className="stepnav-label">
                <span className="stepnav-stage-number">Stage {stageIndex + 1}</span>
                {stage.label}
              </span>
              <span className="stepnav-count">
                {done} of {entries.length}
              </span>
              <ChevronDownIcon className="icon stepnav-chevron" />
            </button>
            <div id={listId} className="stepnav-steps" hidden={!open}>
              {groups.map((group) => (
                <div key={group.name ?? "steps"} className="stepnav-block">
                  {group.name ? <p className="stepnav-group">{group.name}</p> : null}
                  <ol>
                    {group.entries.map((entry) => (
                      <li key={entry.step.id}>
                        <NavLink to={`${track.path}/${entry.step.id}`} onClick={onNavigate}>
                          <StepMarker number={entry.index + 1} state={stepProgress(entry.step, progress)} />
                          <span>{entry.step.title}</span>
                        </NavLink>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
