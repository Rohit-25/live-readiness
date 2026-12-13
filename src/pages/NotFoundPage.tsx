import { Link } from "react-router-dom";
import { readinessTracks } from "../content/tracks";
import { usePageTitle } from "../usePageTitle";

export function NotFoundPage() {
  usePageTitle("Page not found");
  return (
    <main className="container page" id="main" tabIndex={-1}>
      <div className="empty">
        <h1>Page not found</h1>
        <p>This page does not exist. Start from the home page or open a track.</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/">
            Home
          </Link>
          {readinessTracks.map((track) => (
            <Link key={track.id} className="btn btn-secondary" to={track.path}>
              {track.name} track
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
