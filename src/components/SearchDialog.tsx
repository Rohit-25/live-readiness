import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useNavigate } from "react-router-dom";
import { readinessTracks } from "../content/tracks";
import { SearchIcon } from "./Icons";

type Result = {
  id: string;
  trackId: string;
  kind: "Step" | "Point";
  title: string;
  context: string;
  to: string;
  titleText: string;
  text: string;
};

function buildIndex(): Result[] {
  return readinessTracks.flatMap((track) =>
    track.steps.flatMap(({ step, index }) => [
      {
        id: `${track.id}/${step.id}`,
        trackId: track.id,
        kind: "Step" as const,
        title: step.title,
        context: `${track.name} · Step ${index + 1} · ${step.teaser}`,
        to: `${track.path}/${step.id}`,
        titleText: step.title.toLowerCase(),
        text: `${step.title} ${step.teaser} ${step.group ?? ""}`.toLowerCase(),
      },
      ...step.points.map((point) => ({
        id: `${track.id}/${step.id}/${point.id}`,
        trackId: track.id,
        kind: "Point" as const,
        title: point.title,
        context: `${track.name} · Step ${index + 1} · ${step.title}`,
        to: `${track.path}/${step.id}#${point.id}`,
        titleText: point.title.toLowerCase(),
        text: `${point.title} ${point.summary}`.toLowerCase(),
      })),
    ]),
  );
}

function search(index: Result[], query: string): Result[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return index
    .filter((item) => words.every((word) => item.text.includes(word)))
    .map((item) => ({
      item,
      score:
        words.filter((word) => item.titleText.includes(word)).length * 2 + (item.kind === "Step" ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 30)
    .map(({ item }) => item);
}

const stepCount = readinessTracks.reduce((total, track) => total + track.steps.length, 0);
const pointCount = readinessTracks.reduce((total, track) => total + track.pointCount, 0);

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const index = useMemo(buildIndex, []);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const results = useMemo(() => search(index, query), [index, query]);
  const trimmed = query.trim();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    document.getElementById(`search-result-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function handleClose() {
    setQuery("");
    setActive(0);
    onClose();
  }

  function openResult(result: Result) {
    dialogRef.current?.close();
    navigate(result.to);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((current) => Math.min(current + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((current) => Math.max(current - 1, 0));
    } else if (event.key === "Enter" && results[active]) {
      event.preventDefault();
      openResult(results[active]);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="search"
      aria-label="Search"
      onClose={handleClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="search-panel">
        <div className="search-field">
          <SearchIcon />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-label="Search all steps and points"
            aria-autocomplete="list"
            aria-expanded={results.length > 0}
            aria-controls={results.length > 0 ? "search-results" : undefined}
            aria-activedescendant={results.length > 0 ? `search-result-${active}` : undefined}
            placeholder="Search steps and points"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
          />
          <button type="button" className="search-close" onClick={() => dialogRef.current?.close()}>
            <span className="search-close-key">Esc</span>
            <span className="search-close-text">Close</span>
          </button>
        </div>

        {results.length > 0 ? (
          <ul id="search-results" className="search-results" role="listbox" aria-label="Results">
            {results.map((result, position) => (
              <li
                key={result.id}
                id={`search-result-${position}`}
                className="search-result"
                role="option"
                aria-selected={position === active}
                data-track={result.trackId}
                onMouseMove={() => setActive(position)}
                onClick={() => openResult(result)}
              >
                <span className="search-kind">{result.kind}</span>
                <span className="search-text">
                  <span className="search-title">{result.title}</span>
                  <span className="search-context">{result.context}</span>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="search-empty" aria-live="polite">
            {trimmed
              ? `No steps or points match “${trimmed}”.`
              : `Search ${stepCount} steps and ${pointCount} points across every track.`}
          </p>
        )}

        <p className="search-foot" aria-hidden="true">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> to move
          </span>
          <span>
            <kbd>Enter</kbd> to open
          </span>
          <span>
            <kbd>Esc</kbd> to close
          </span>
        </p>
      </div>
    </dialog>
  );
}
