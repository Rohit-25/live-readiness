import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, ChevronDownIcon, CloseIcon, ListIcon } from "../components/Icons";
import { PointList, usePointViews, type PointItem } from "../components/PointList";
import { ProgressBar } from "../components/ProgressBar";
import { StepNav } from "../components/StepNav";
import { findStep, type ReadinessTrack, type StepEntry } from "../content/track";
import { rememberStep } from "../state/preferences";
import { pointKey, stepProgress, trackProgress, useTrackProgress } from "../state/progress";
import { usePageTitle } from "../usePageTitle";

export function TrackStepPage({ track }: { track: ReadinessTrack }) {
  const { stepId = "" } = useParams();
  const entry = findStep(track, stepId);
  if (!entry) return <Navigate to={track.path} replace />;
  return <StepView key={`${track.id}/${entry.step.id}`} track={track} entry={entry} />;
}

function StepView({ track, entry }: { track: ReadinessTrack; entry: StepEntry }) {
  const { step, stage, index } = entry;
  const { progress, setStatus } = useTrackProgress(track);
  const navigate = useNavigate();
  const views = usePointViews();
  const sheetRef = useRef<HTMLDialogElement>(null);
  usePageTitle(step.title);

  const state = stepProgress(step, progress);
  const totals = trackProgress(track, progress);
  const stageNumber = track.stages.indexOf(stage) + 1;
  const isStageStart = stage.steps[0].id === step.id;
  const previous = index > 0 ? track.steps[index - 1] : undefined;
  const next = index < track.steps.length - 1 ? track.steps[index + 1] : undefined;
  const previousPath = previous ? `${track.path}/${previous.step.id}` : track.path;
  const nextPath = next ? `${track.path}/${next.step.id}` : track.path;
  const stepKeys = step.points.map((point) => pointKey(step.id, point.id));
  const items: PointItem[] = step.points.map((point) => ({ id: point.id, track, entry, point }));
  const allOpen = items.every((item) => views.views[item.id]);

  useEffect(() => {
    rememberStep(track.id, step.id);
  }, [track.id, step.id]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable], dialog")) return;
      if (event.key === "ArrowLeft" && previous) navigate(previousPath);
      if (event.key === "ArrowRight" && next) navigate(nextPath);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate, previous, next, previousPath, nextPath]);

  return (
    <div className="container step-layout" data-track={track.id}>
      <aside className="sidebar" aria-label={`${track.name} track`}>
        <div className="sidebar-head">
          <Link className="sidebar-track" to={track.path}>
            {track.name} track
          </Link>
          <p className="sidebar-meta">
            {totals.done} of {totals.total} steps done
          </p>
          <ProgressBar value={totals.done} max={totals.total} label={`${track.name} track progress`} />
        </div>
        <StepNav track={track} currentStageId={stage.id} idPrefix="side" />
        <p className="sidebar-tip">
          Tip: press <kbd>←</kbd> or <kbd>→</kbd> to move between steps.
        </p>
      </aside>

      <main className="step-main" id="main" tabIndex={-1}>
        <p className="step-context">
          Stage {stageNumber} · {stage.label}
          {step.group ? ` · ${step.group}` : null}
          <span className="step-context-count">
            {" "}
            · Step {index + 1} of {track.steps.length}
          </span>
        </p>
        <h1>{step.title}</h1>
        <ClampText text={step.intro} />

        {isStageStart ? (
          <details className="about-stage">
            <summary>
              About this stage
              <ChevronDownIcon className="icon about-stage-chevron" />
            </summary>
            <div className="about-stage-body">
              <p className="about-stage-title">
                Stage {stageNumber} · {stage.title}
              </p>
              <p>{stage.intro}</p>
            </div>
          </details>
        ) : null}

        {step.onlyIf ? (
          <div className="applies">
            <p>
              <strong>{step.onlyIf}</strong>{" "}
              {state.skipped
                ? "You have marked this step as not applying to your app."
                : "If it does not fit your app, you can skip it."}
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-small"
              onClick={() => setStatus(stepKeys, state.skipped ? null : "na")}
            >
              {state.skipped ? "It applies to us" : "This does not apply to us"}
            </button>
          </div>
        ) : null}

        <div className="points-head">
          <h2>What to have in place</h2>
          <p className="points-count">
            {state.resolved} of {state.total} done
          </p>
          <button
            type="button"
            className="btn btn-quiet btn-small points-all"
            onClick={() => views.setAll(items.map((item) => item.id), !allOpen)}
          >
            {allOpen ? "Close all" : "Open all"}
          </button>
        </div>
        <p className="points-hint">Tick a point only when it is done and you can show the proof.</p>

        <PointList sections={[{ id: step.id, items }]} views={views} />

        <section className={`outcome${state.complete ? " outcome--done" : ""}`} aria-live="polite">
          <span className="outcome-icon" aria-hidden="true">
            {state.complete ? <CheckIcon /> : null}
          </span>
          <div>
            <p className="outcome-label">
              {state.skipped ? "Skipped" : state.complete ? "Step complete" : "Where this step gets you"}
            </p>
            <p className="outcome-text">
              {state.skipped ? "This step does not apply to your app." : step.outcome}
            </p>
          </div>
        </section>

        <nav className="pager" aria-label="Steps">
          <Link className="pager-prev" to={previousPath}>
            <ArrowLeftIcon />
            {previous ? "Previous" : "Overview"}
          </Link>
          {next ? (
            <Link className="next-card" to={nextPath}>
              <span className="next-card-text">
                <span className="next-label">
                  {next.stage.id !== stage.id
                    ? `Next stage · ${next.stage.label}`
                    : `Up next · Step ${next.index + 1}`}
                </span>
                <span className="next-title">{next.step.title}</span>
                <span className="next-teaser">{next.step.teaser}</span>
              </span>
              <ArrowRightIcon />
            </Link>
          ) : (
            <div className="end-card">
              <p className="end-title">That is the whole {track.name} track.</p>
              <p>
                Look back over the map to see what is still open.{" "}
                <Link to={track.path}>Back to the overview</Link>
              </p>
            </div>
          )}
        </nav>
      </main>

      <nav className="dock" aria-label="Step navigation">
        <Link className="dock-arrow" to={previousPath} aria-label={previous ? "Previous step" : "Track overview"}>
          <ArrowLeftIcon />
        </Link>
        <button
          type="button"
          className="dock-steps"
          aria-haspopup="dialog"
          onClick={() => sheetRef.current?.showModal()}
        >
          <ListIcon />
          <span>
            Step {index + 1} of {track.steps.length}
          </span>
          <span className="dock-done">
            {totals.done} of {totals.total} done
          </span>
        </button>
        <Link className="dock-arrow" to={nextPath} aria-label={next ? "Next step" : "Track overview"}>
          <ArrowRightIcon />
        </Link>
      </nav>

      <dialog
        ref={sheetRef}
        className="sheet"
        aria-label={`${track.name} steps`}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="sheet-panel">
          <div className="sheet-head">
            <div>
              <p className="sheet-title">{track.name} track</p>
              <p className="sidebar-meta">
                {totals.done} of {totals.total} steps done
              </p>
            </div>
            <button
              type="button"
              className="icon-button"
              aria-label="Close"
              onClick={() => sheetRef.current?.close()}
            >
              <CloseIcon />
            </button>
          </div>
          <ProgressBar value={totals.done} max={totals.total} label={`${track.name} track progress`} />
          <StepNav
            track={track}
            currentStageId={stage.id}
            idPrefix="sheet"
            onNavigate={() => sheetRef.current?.close()}
          />
        </div>
      </dialog>
    </div>
  );
}

function ClampText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [open, setOpen] = useState(false);
  const [clamped, setClamped] = useState(false);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () => {
      element.classList.add("story--clamped");
      const clampedHeight = element.clientHeight;
      element.classList.remove("story--clamped");
      const fullHeight = element.scrollHeight;
      if (!open) element.classList.add("story--clamped");
      setClamped(fullHeight > clampedHeight + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [open, text]);

  return (
    <>
      <p ref={ref} className={`story${open ? "" : " story--clamped"}`}>
        {text}
      </p>
      {clamped ? (
        <button type="button" className="link-button story-more" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Less" : "More"}
        </button>
      ) : null}
    </>
  );
}
