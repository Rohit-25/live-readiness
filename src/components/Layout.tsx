import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useMatch } from "react-router-dom";
import type { ReadinessTrack } from "../content/track";
import { readinessTracks } from "../content/tracks";
import { site } from "../site";
import { useTheme } from "../state/preferences";
import { trackProgress, useTrackProgress } from "../state/progress";
import { ArrowLeftIcon, CheckIcon, MoonIcon, SearchIcon, SunIcon } from "./Icons";
import { ProgressRing } from "./ProgressRing";
import { SearchDialog } from "./SearchDialog";

const isApple = /Mac|iPhone|iPad/.test(navigator.userAgent);

export function Layout() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const stepMatch = useMatch("/:trackId/:stepId");
  const stepTrack = readinessTracks.find((track) => track.id === stepMatch?.params.trackId);

  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className={`app${stepTrack ? " app--step" : ""}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={`topbar${stepTrack ? " topbar--in-track" : ""}`}>
        <div className="container topbar-inner">
          <Link to="/" className="brand" aria-label="Live Readiness home">
            <span className="brand-mark" aria-hidden="true">
              <CheckIcon />
            </span>
            <span className="brand-name">Live Readiness</span>
          </Link>
          {stepTrack ? <TrackBar track={stepTrack} /> : null}
          <nav className="tracknav" aria-label="Tracks">
            {readinessTracks.map((track) => (
              <NavLink key={track.id} to={track.path} data-track={track.id}>
                {track.name}
              </NavLink>
            ))}
          </nav>
          <div className="topbar-tools">
            <button
              type="button"
              className="search-button"
              aria-label="Search all steps and points"
              aria-keyshortcuts={isApple ? "Meta+K" : "Control+K"}
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon />
              <span className="search-button-text">Search</span>
              <kbd>{isApple ? "⌘ K" : "Ctrl K"}</kbd>
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              onClick={toggleTheme}
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </div>
      </header>

      <Outlet />

      <footer className="footer">
        <div className="container footer-inner">
          <p>Live Readiness · Build it. Secure it. Keep it running.</p>
          <p>
            <a href={site.linkedInUrl} target="_blank" rel="noopener noreferrer">
              Suggest a change on LinkedIn
            </a>
            {" · "}
            Last reviewed {site.lastReviewed}
          </p>
          <p>Your progress is saved in this browser only.</p>
          <button type="button" className="link-button footer-theme" onClick={toggleTheme}>
            {theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          </button>
        </div>
      </footer>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

function TrackBar({ track }: { track: ReadinessTrack }) {
  const { progress } = useTrackProgress(track);
  const { done, total } = trackProgress(track, progress);
  return (
    <div className="topbar-track" data-track={track.id}>
      <Link className="topbar-back" to={track.path}>
        <ArrowLeftIcon />
        {track.name}
      </Link>
      <span className="topbar-progress">
        <ProgressRing value={done} max={total} size={20} />
        <span aria-hidden="true">
          {done}/{total}
        </span>
        <span className="visually-hidden">
          {done} of {total} steps done
        </span>
      </span>
    </div>
  );
}
