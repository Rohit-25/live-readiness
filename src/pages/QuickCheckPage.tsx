import { Link } from "react-router-dom";
import { ChevronRightIcon } from "../components/Icons";
import { PointList, usePointViews, type PointSection } from "../components/PointList";
import { ProgressRing } from "../components/ProgressRing";
import { startHere } from "../content/start-here";
import { readinessTracks } from "../content/tracks";
import { pointKey, stepProgress, useProgress } from "../state/progress";
import { usePageTitle } from "../usePageTitle";

const sections: PointSection[] = readinessTracks
  .map((track) => ({
    id: track.id,
    title: track.name,
    trackId: track.id,
    items: startHere
      .filter((item) => item.track === track)
      .map((item) => ({ ...item, id: `${track.id}-${item.point.id}` })),
  }))
  .filter((section) => section.items.length > 0);

export function QuickCheckPage() {
  usePageTitle("The 5-minute check");
  const { progress } = useProgress();
  const views = usePointViews();
  const done = startHere.filter((item) => progress[item.track.id]?.[pointKey(item.entry.step.id, item.point.id)]).length;

  return (
    <main className="container container--narrow page" id="main" tabIndex={-1}>
      <header className="page-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>The 5-minute check</span>
        </nav>
        <h1>Is your app ready? Start with these {startHere.length}.</h1>
        <p className="page-lead">
          These {startHere.length} points come from all three tracks. They are easy to miss and hard to fix
          once you are live. Tick what you already have, and what is left is where to start.
        </p>
      </header>

      <div className="quick-status">
        <ProgressRing value={done} max={startHere.length} size={44} />
        <div>
          <p className="quick-status-title">
            {done} of {startHere.length} done
          </p>
          <p>Tick a point only when it is done and you can show the proof.</p>
        </div>
      </div>

      <PointList sections={sections} views={views} showStepLink />

      <section className="quick-more" aria-labelledby="quick-more-title">
        <h2 id="quick-more-title">Go further</h2>
        <p>Each track has the full map, step by step. Your ticks from this check are already there.</p>
        <ul className="quick-tracks">
          {readinessTracks.map((track) => {
            const resolved = track.steps.reduce(
              (total, entry) => total + stepProgress(entry.step, progress[track.id] ?? {}).resolved,
              0,
            );
            return (
              <li key={track.id} data-track={track.id}>
                <Link to={track.path}>
                  <span className="quick-track-text">
                    <span className="quick-track-name">{track.name} track</span>
                    <span className="quick-track-meta">{track.pointCount - resolved} points left</span>
                  </span>
                  <ChevronRightIcon />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
