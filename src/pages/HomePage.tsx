import { Link } from "react-router-dom";
import {
  ArrowRightIcon,
  BackendIcon,
  CheckIcon,
  ChevronDownIcon,
  CloudIcon,
  FrontendIcon,
  LayersIcon,
  ProofIcon,
  RouteIcon,
} from "../components/Icons";
import { ProgressRing } from "../components/ProgressRing";
import { cloudTrack } from "../content/cloud";
import { findPoint, type TrackPoint } from "../content/start-here";
import { findStep, type ReadinessTrack } from "../content/track";
import { readinessTracks, tracks, type TrackId } from "../content/tracks";
import { useLastStep } from "../state/preferences";
import { firstOpenStep, trackProgress, useTrackProgress } from "../state/progress";
import { usePageTitle } from "../usePageTitle";

const trackIcons: Record<TrackId, typeof CloudIcon> = {
  frontend: FrontendIcon,
  backend: BackendIcon,
  cloud: CloudIcon,
};

const stepCount = readinessTracks.reduce((total, track) => total + track.steps.length, 0);
const pointCount = readinessTracks.reduce((total, track) => total + track.pointCount, 0);
const story = findPoint(cloudTrack, "restore-tested");

const gets = [
  {
    icon: LayersIcon,
    title: "Frontend, backend and cloud together",
    text: `${stepCount} steps and ${pointCount} points, from the first decisions to the yearly review.`,
  },
  {
    icon: ProofIcon,
    title: "Clear about done",
    text: "Each point says what good enough looks like, who owns it, how often to check it, and the proof to keep.",
  },
  {
    icon: RouteIcon,
    title: "Your way",
    text: "Start with the 5-minute check, follow a track step by step, or search for one point. No account, nothing to install.",
  },
];

const faqs = [
  {
    question: "Is it free? Do I need an account?",
    answer:
      "It's free, and there's no account. Your ticks are saved in this browser only. To share what's left with your team, use Copy list or Print on a track page.",
  },
  {
    question: "I build with AI. Why would I need this?",
    answer:
      "AI tools are good at answering the questions you ask. This map is the list of questions: what a live app needs, why it matters, and what done looks like. Use it next to your AI tools to check what they built.",
  },
  {
    question: `Do I need all ${pointCount} points?`,
    answer:
      "No. Some points only apply to certain apps, and you can mark those as not applying. Start with the 5-minute check, then work through the track for the part you own.",
  },
  {
    question: "Will it tell me how to set things up?",
    answer:
      "No, it isn't a setup guide. Each point explains what is needed and why, what done looks like, who owns it, and the proof to keep. The Cloud track names the service to use on Azure, AWS and Google Cloud, but how you build it is up to you.",
  },
  {
    question: "Is it only for web apps?",
    answer:
      "It's built around web apps. The Backend and Cloud tracks also fit the server side of mobile apps and APIs. The Frontend track is for apps that run in a browser.",
  },
  {
    question: "How is it different from OWASP, AWS Well-Architected or learning roadmaps?",
    answer:
      "OWASP goes deep on security, and Well-Architected goes deep on one cloud. Learning roadmaps show what to learn. This is a checklist for your own app: frontend, backend and cloud side by side, in the order you would do them, in plain words. It works well next to those guides.",
  },
  {
    question: "Is this an audit or a compliance check?",
    answer:
      "No. It helps your team see what is in place and what is left. It doesn't certify anything, and ticking every point doesn't make an app compliant with any standard.",
  },
];

export function HomePage() {
  usePageTitle("");
  const preview = findStep(cloudTrack, "sign-in") ?? cloudTrack.steps[0];
  const previewStageNumber = cloudTrack.stages.indexOf(preview.stage) + 1;

  return (
    <main className="page" id="main" tabIndex={-1}>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <ResumeCard />
            <p className="pill">A free map for taking web apps live</p>
            <h1>From “it works” to “it’s ready.”</h1>
            <p className="hero-sub">
              What a web app needs to go live and stay live, in plain words. Check your app against it and see
              what you're missing, whether you built it yourself or with AI.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/quick-check">
                Start the 5-minute check
                <ArrowRightIcon />
              </Link>
              <a className="btn btn-secondary" href="#tracks">
                See the full map
              </a>
            </div>
            <p className="hero-note">Free · No sign-up · Your progress stays in your browser</p>
          </div>

          <div className="preview" aria-hidden="true" data-track="cloud">
            <div className="preview-head">
              <span>
                Stage {previewStageNumber} · {preview.stage.label}
              </span>
              <span className="preview-count">
                Step {preview.index + 1} of {cloudTrack.steps.length}
              </span>
            </div>
            <p className="preview-title">{preview.step.title}</p>
            <ul className="preview-list">
              {preview.step.points.map((point, index) => (
                <li key={point.id} className={index < 2 ? "is-done" : undefined}>
                  <span className="preview-check">
                    <CheckIcon />
                  </span>
                  {point.title}
                </li>
              ))}
            </ul>
            <div className="preview-why">
              <span>If we miss it</span>
              {preview.step.points[0].ifMissed}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="tracks">
        <div className="container">
          <div className="section-head">
            <p className="section-label">The full map</p>
            <h2>What do you want to check?</h2>
            <p>Pick a track and tick what you already have. Whatever is left is what you're missing.</p>
          </div>
          <div className="track-grid">
            {tracks.map((item) => {
              const Icon = trackIcons[item.id];
              if (!item.track) {
                return (
                  <article key={item.id} className="track-card" data-track={item.id}>
                    <div className="track-top">
                      <span className="track-icon">
                        <Icon />
                      </span>
                      <h3>{item.name}</h3>
                      <span className="badge badge--muted">Coming soon</span>
                    </div>
                    <p className="track-text">{item.description}</p>
                  </article>
                );
              }
              return <OpenTrackCard key={item.id} track={item.track} description={item.description} icon={Icon} />;
            })}
          </div>
        </div>
      </section>

      {story ? <StorySection story={story} /> : null}

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>What you get</h2>
          </div>
          <ul className="gets">
            {gets.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="gets-icon">
                  <Icon />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Common questions</h2>
          </div>
          <div className="faq">
            {faqs.map(({ question, answer }) => (
              <details key={question} className="faq-item">
                <summary>
                  {question}
                  <ChevronDownIcon className="icon faq-chevron" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="container">
          <h2>Build it. Secure it. Keep it running.</h2>
          <p>Start with the points that are easiest to miss.</p>
          <Link className="btn btn-primary" to="/quick-check">
            Start the 5-minute check
            <ArrowRightIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}

function StorySection({ story: { track, entry, point } }: { story: TrackPoint }) {
  const headline = point.why.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? point.why;
  return (
    <section className="section">
      <div className="container">
        <div className="story-grid">
          <div>
            <p className="section-label">Why it's easy to miss things</p>
            <h2 className="story-headline">{headline}</h2>
          </div>
          <figure className="story-card" data-track={track.id}>
            <p className="story-example">{point.example}</p>
            <p className="story-turn">
              Nothing looked broken. The backups ran every night. Nobody had asked the one question that
              mattered: has anyone ever restored one?
            </p>
            <dl className="story-facts">
              <div>
                <dt>Good enough</dt>
                <dd>{point.goodEnough}</dd>
              </div>
              <div>
                <dt>How often</dt>
                <dd>{point.howOften}</dd>
              </div>
              <div>
                <dt>Proof to keep</dt>
                <dd>{point.proof}</dd>
              </div>
            </dl>
            <figcaption className="story-source">
              From the {track.name} track ·{" "}
              <Link to={`${track.path}/${entry.step.id}#${point.id}`}>Open this point</Link>
            </figcaption>
          </figure>
        </div>
        <p className="story-line">AI answers what you ask. This shows you what to ask.</p>
      </div>
    </section>
  );
}

function ResumeCard() {
  const lastStep = useLastStep();
  const track = readinessTracks.find((item) => item.id === lastStep?.trackId);
  const entry = track && lastStep ? findStep(track, lastStep.stepId) : undefined;
  if (!track || !entry) return null;
  return (
    <Link className="resume" to={`${track.path}/${entry.step.id}`} data-track={track.id}>
      <span className="resume-text">
        <span className="resume-label">Continue where you left off</span>
        <span className="resume-title">{entry.step.title}</span>
        <span className="resume-meta">
          {track.name} track · Step {entry.index + 1} of {track.steps.length}
        </span>
      </span>
      <ArrowRightIcon />
    </Link>
  );
}

type OpenTrackCardProps = {
  track: ReadinessTrack;
  description: string;
  icon: typeof CloudIcon;
};

function OpenTrackCard({ track, description, icon: Icon }: OpenTrackCardProps) {
  const { progress } = useTrackProgress(track);
  const totals = trackProgress(track, progress);
  const started = Object.keys(progress).length > 0;
  const nextEntry = firstOpenStep(track, progress);
  const continueTo = started && nextEntry ? `${track.path}/${nextEntry.step.id}` : track.path;

  return (
    <article className="track-card" data-track={track.id}>
      <div className="track-top">
        <span className="track-icon">
          <Icon />
        </span>
        <h3>{track.name}</h3>
        {started ? (
          <span className="track-progress">
            <ProgressRing value={totals.done} max={totals.total} size={24} />
            <span>
              {totals.done} of {totals.total}
              <span className="visually-hidden"> steps done</span>
            </span>
          </span>
        ) : null}
      </div>
      <p className="track-text">{description}</p>
      <p className="track-meta">
        {track.steps.length} steps · {track.pointCount} points
      </p>
      <Link className="btn btn-secondary" to={continueTo}>
        {started ? "Continue" : `Open the ${track.name} track`}
        <ArrowRightIcon />
      </Link>
    </article>
  );
}
