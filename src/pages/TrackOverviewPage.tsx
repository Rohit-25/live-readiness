import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CopyIcon,
  PrintIcon,
} from "../components/Icons";
import { ProgressRing } from "../components/ProgressRing";
import { StepMarker } from "../components/StepMarker";
import { startHere } from "../content/start-here";
import type { ReadinessTrack, StepEntry, StepGroup } from "../content/track";
import type { Point, Stage } from "../content/types";
import {
  firstOpenStep,
  pointKey,
  stepProgress,
  trackProgress,
  useTrackProgress,
  type ProgressMap,
} from "../state/progress";
import { usePageTitle } from "../usePageTitle";

export function TrackOverviewPage({ track }: { track: ReadinessTrack }) {
  usePageTitle(`${track.name} track`);
  const { progress, reset } = useTrackProgress(track);
  const totals = trackProgress(track, progress);
  const started = Object.keys(progress).length > 0;
  const nextEntry = firstOpenStep(track, progress);

  function clearProgress() {
    if (window.confirm(`Clear every tick in the ${track.name} track?`)) reset();
  }

  return (
    <main className="container page" id="main" tabIndex={-1} data-track={track.id}>
      <header className="page-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>{track.name} track</span>
        </nav>
        <h1>{track.name} track</h1>
        <p className="page-lead">{track.lead}</p>
      </header>

      <section className="progress-card" aria-label="Your progress">
        <ProgressRing value={totals.done} max={totals.total} size={44} />
        <div className="progress-card-text">
          <p className="progress-card-title">
            {totals.done} of {totals.total} steps done
          </p>
          <p className="progress-card-meta">
            {track.steps.length} steps · {track.pointCount} points
          </p>
        </div>
        {nextEntry ? (
          <Link className="btn btn-primary" to={`${track.path}/${nextEntry.step.id}`}>
            {started ? `Continue with step ${nextEntry.index + 1}` : "Start with step 1"}
            <ArrowRightIcon />
          </Link>
        ) : (
          <p className="all-done">Every step is done or marked as not applying.</p>
        )}
      </section>

      <WhatsLeft track={track} progress={progress} />

      <h2 className="stages-title">The full map</h2>
      <div className="stages">
        {track.stageEntries.map(({ stage, entries, groups }, stageIndex) => (
          <StageFold
            key={stage.id}
            track={track}
            stage={stage}
            number={stageIndex + 1}
            entries={entries}
            groups={groups}
            progress={progress}
            defaultOpen={stage.id === nextEntry?.stage.id}
          />
        ))}
      </div>

      {started ? (
        <div className="reset-row">
          <button type="button" className="link-button link-button--danger" onClick={clearProgress}>
            Clear my progress
          </button>
        </div>
      ) : null}
    </main>
  );
}

type OpenPoint = { entry: StepEntry; point: Point };
type LeftGroup = { stage: Stage; number: number; items: OpenPoint[] };

function WhatsLeft({ track, progress }: { track: ReadinessTrack; progress: ProgressMap }) {
  const [showAll, setShowAll] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const left = track.steps.flatMap((entry) =>
    entry.step.points
      .filter((point) => !progress[pointKey(entry.step.id, point.id)])
      .map((point) => ({ entry, point })),
  );
  const firstPoints = startHere.filter((item) => item.track === track).map((item) => item.point);
  const rank = (item: OpenPoint) => {
    const position = firstPoints.indexOf(item.point);
    return position < 0 ? firstPoints.length : position;
  };
  const nextFive = [...left].sort((a, b) => rank(a) - rank(b)).slice(0, 5);
  const groups: LeftGroup[] = track.stageEntries
    .map(({ stage }, stageIndex) => ({
      stage,
      number: stageIndex + 1,
      items: left.filter((item) => item.entry.stage === stage),
    }))
    .filter((group) => group.items.length > 0);

  async function copyList() {
    setCopyState((await copyText(listText(track, groups, left.length))) ? "copied" : "failed");
    window.setTimeout(() => setCopyState("idle"), 2500);
  }

  function row({ entry, point }: OpenPoint) {
    return (
      <li key={`${entry.step.id}/${point.id}`}>
        <Link className="left-row" to={`${track.path}/${entry.step.id}#${point.id}`}>
          <span className="left-box" aria-hidden="true" />
          <span className="left-text">
            <span className="left-title">{point.title}</span>
            <span className="left-meta">
              {firstPoints.includes(point) ? <span className="left-start">Start here · </span> : null}
              Step {entry.index + 1} · {entry.step.title}
            </span>
          </span>
          <ChevronRightIcon className="icon left-chevron" />
        </Link>
      </li>
    );
  }

  return (
    <>
      <section className="left" aria-labelledby="left-title">
        <div className="left-head">
          <div>
            <h2 id="left-title">What's left</h2>
            <p className="left-count">
              {left.length === 0
                ? "Every point is done or marked as not applying."
                : `${left.length} of ${track.pointCount} points still open`}
            </p>
          </div>
          {left.length > 0 ? (
            <div className="left-tools">
              <button type="button" className="btn btn-quiet btn-small" onClick={copyList}>
                {copyState === "copied" ? <CheckIcon /> : <CopyIcon />}
                {copyState === "copied" ? "Copied" : copyState === "failed" ? "Could not copy" : "Copy list"}
              </button>
              <button type="button" className="btn btn-quiet btn-small" onClick={printList}>
                <PrintIcon />
                Print
              </button>
            </div>
          ) : null}
        </div>

        {left.length > 0 && showAll
          ? groups.map((group) => (
              <div key={group.stage.id} className="left-group">
                <h3 className="left-group-title">
                  Stage {group.number} · {group.stage.label}
                </h3>
                <ol className="left-list">{group.items.map(row)}</ol>
              </div>
            ))
          : null}
        {left.length > 0 && !showAll ? (
          <ol className="left-list" aria-label="Next 5">
            {nextFive.map(row)}
          </ol>
        ) : null}
        {left.length > nextFive.length ? (
          <button
            type="button"
            className="link-button left-more"
            aria-expanded={showAll}
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "Show the next 5" : `Show all ${left.length}`}
          </button>
        ) : null}
        <span className="visually-hidden" role="status">
          {copyState === "copied" ? "List copied" : copyState === "failed" ? "Could not copy the list" : ""}
        </span>
      </section>

      <div className="print-sheet">
        <h1>{track.name} track: what's left</h1>
        <p>
          {left.length} points still open · {new Date().toLocaleDateString(undefined, { dateStyle: "long" })} ·{" "}
          {window.location.host}
          {track.path}
        </p>
        {groups.map((group) => (
          <section key={group.stage.id}>
            <h2>
              Stage {group.number} · {group.stage.label}
            </h2>
            <ul>
              {group.items.map(({ entry, point }) => (
                <li key={`${entry.step.id}/${point.id}`}>
                  <strong>{point.title}</strong>
                  <span>Good enough: {point.goodEnough}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

function listText(track: ReadinessTrack, groups: LeftGroup[], count: number): string {
  const lines = [
    `# ${track.name} track: what's left (${count} ${count === 1 ? "point" : "points"})`,
    `${window.location.origin}${track.path}`,
  ];
  for (const group of groups) {
    lines.push("", `## Stage ${group.number} · ${group.stage.label}`);
    for (const { point } of group.items) lines.push(`- [ ] ${point.title}`, `  Good enough: ${point.goodEnough}`);
  }
  return lines.join("\n");
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    return copied;
  }
}

function printList() {
  const root = document.documentElement;
  root.classList.add("print-left");
  window.addEventListener("afterprint", () => root.classList.remove("print-left"), { once: true });
  window.print();
}

type StageFoldProps = {
  track: ReadinessTrack;
  stage: Stage;
  number: number;
  entries: StepEntry[];
  groups: StepGroup[];
  progress: ProgressMap;
  defaultOpen: boolean;
};

function StageFold({ track, stage, number, entries, groups, progress, defaultOpen }: StageFoldProps) {
  const [open, setOpen] = useState(defaultOpen);
  const done = entries.filter((entry) => stepProgress(entry.step, progress).complete).length;
  const bodyId = `stage-${stage.id}`;

  return (
    <div className="fold">
      <h3 className="fold-heading">
        <button
          type="button"
          className="fold-button"
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={() => setOpen(!open)}
        >
          <ProgressRing value={done} max={entries.length} size={28} />
          <span className="fold-text">
            <span className="fold-label">
              Stage {number} · {stage.label}
            </span>
            <span className="fold-title">{stage.title}</span>
          </span>
          <span className="fold-count">
            {done} of {entries.length}
            <span className="visually-hidden"> steps done</span>
          </span>
          <ChevronDownIcon className="icon fold-chevron" />
        </button>
      </h3>
      <div id={bodyId} className="fold-body" hidden={!open}>
        <p className="fold-intro">{stage.intro}</p>
        {groups.map((group) => (
          <div key={group.name ?? "steps"} className="timeline-block">
            {group.name ? <h4 className="timeline-group">{group.name}</h4> : null}
            <ol className="timeline">
              {group.entries.map((entry) => {
                const state = stepProgress(entry.step, progress);
                return (
                  <li key={entry.step.id}>
                    <Link className="timeline-row" to={`${track.path}/${entry.step.id}`}>
                      <StepMarker number={entry.index + 1} state={state} />
                      <span className="timeline-text">
                        <span className="timeline-title">{entry.step.title}</span>
                        <span className="timeline-teaser">{entry.step.teaser}</span>
                        {entry.step.onlyIf ? <span className="timeline-tag">{entry.step.onlyIf}</span> : null}
                      </span>
                      <span className="timeline-count">
                        {state.skipped ? "Does not apply" : `${state.resolved} of ${state.total}`}
                      </span>
                      <ChevronRightIcon className="icon timeline-chevron" />
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
