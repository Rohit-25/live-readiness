import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import type { ReadinessTrack, StepEntry } from "../content/track";
import type { CloudServices, Point } from "../content/types";
import { useCloudChoice, type CloudChoice } from "../state/preferences";
import { pointKey, useProgress, type PointStatus } from "../state/progress";
import { useIsPhone } from "../useMediaQuery";
import {
  AlertIcon,
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ClockIcon,
  CloseIcon,
  ProofIcon,
  UserIcon,
} from "./Icons";

export type PointView = "why" | "real";

export type PointItem = {
  id: string;
  track: ReadinessTrack;
  entry: StepEntry;
  point: Point;
};

export type PointSection = {
  id: string;
  title?: string;
  trackId?: string;
  items: PointItem[];
};

export type PointViews = ReturnType<typeof usePointViews>;

export function usePointViews() {
  const [views, setViews] = useState<Record<string, PointView>>({});
  const [lastView, setLastView] = useState<PointView>("why");

  const setView = useCallback((id: string, view: PointView | null) => {
    setViews((current) => {
      const next = { ...current };
      if (view) next[id] = view;
      else delete next[id];
      return next;
    });
    if (view) setLastView(view);
  }, []);

  const ensureOpen = useCallback((id: string) => {
    setViews((current) => (current[id] ? current : { ...current, [id]: "why" }));
  }, []);

  const setAll = useCallback(
    (ids: string[], open: boolean) =>
      setViews((current) => (open ? Object.fromEntries(ids.map((id) => [id, current[id] ?? lastView])) : {})),
    [lastView],
  );

  return { views, lastView, setView, ensureOpen, setAll };
}

type PointListProps = {
  sections: PointSection[];
  views: PointViews;
  showStepLink?: boolean;
};

export function PointList({ sections, views, showStepLink = false }: PointListProps) {
  const { progress, setStatus } = useProgress();
  const isPhone = useIsPhone();
  const location = useLocation();
  const navigate = useNavigate();
  const items = sections.flatMap((section) => section.items);
  const hashId = decodeURIComponent(location.hash.slice(1));
  const hashIndex = items.findIndex((item) => item.id === hashId);
  const linkedId = hashIndex >= 0 ? hashId : null;
  const { ensureOpen } = views;

  function statusOf(item: PointItem): PointStatus | undefined {
    return progress[item.track.id]?.[pointKey(item.entry.step.id, item.point.id)];
  }

  function setItemStatus(item: PointItem, status: PointStatus | null) {
    setStatus(item.track.id, [pointKey(item.entry.step.id, item.point.id)], status);
  }

  useEffect(() => {
    if (isPhone || !linkedId) return;
    ensureOpen(linkedId);
    let cancelled = false;
    document.fonts.ready.then(() =>
      requestAnimationFrame(() => {
        if (cancelled) return;
        const row = document.getElementById(linkedId);
        row?.scrollIntoView({ block: "start", behavior: "instant" });
        row?.querySelector<HTMLElement>(".point-toggle")?.focus({ preventScroll: true });
      }),
    );
    return () => {
      cancelled = true;
    };
  }, [isPhone, linkedId, ensureOpen]);

  function openItem(item: PointItem) {
    if (isPhone) navigate({ hash: item.id }, { state: { sheet: true } });
    else views.setView(item.id, views.views[item.id] ? null : views.lastView);
  }

  function closeSheet() {
    if ((location.state as { sheet?: boolean } | null)?.sheet) navigate(-1);
    else navigate({ hash: "" }, { replace: true });
  }

  return (
    <>
      {sections.map((section) => {
        const list = (
          <ol className="point-list">
            {section.items.map((item) => (
              <PointRow
                key={item.id}
                item={item}
                status={statusOf(item)}
                view={isPhone ? null : (views.views[item.id] ?? null)}
                isPhone={isPhone}
                showStepLink={showStepLink}
                onOpen={() => openItem(item)}
                onViewChange={(view) => views.setView(item.id, view)}
                onStatusChange={(status) => setItemStatus(item, status)}
              />
            ))}
          </ol>
        );
        if (!section.title) return <Fragment key={section.id}>{list}</Fragment>;
        return (
          <section
            key={section.id}
            className="point-section"
            data-track={section.trackId}
            aria-labelledby={`section-${section.id}`}
          >
            <h2 id={`section-${section.id}`} className="point-section-title">
              {section.title}
            </h2>
            {list}
          </section>
        );
      })}
      {isPhone ? (
        <PointSheet
          items={items}
          index={hashIndex}
          views={views}
          showStepLink={showStepLink}
          statusOf={statusOf}
          onStatusChange={setItemStatus}
          onShow={(index) => navigate({ hash: items[index].id }, { replace: true, state: location.state })}
          onClose={closeSheet}
        />
      ) : null}
    </>
  );
}

type PointRowProps = {
  item: PointItem;
  status: PointStatus | undefined;
  view: PointView | null;
  isPhone: boolean;
  showStepLink: boolean;
  onOpen: () => void;
  onViewChange: (view: PointView) => void;
  onStatusChange: (status: PointStatus | null) => void;
};

function PointRow({ item, status, view, isPhone, showStepLink, onOpen, onViewChange, onStatusChange }: PointRowProps) {
  const { point } = item;
  const detailId = `point-${item.id}`;
  const Chevron = isPhone ? ChevronRightIcon : ChevronDownIcon;
  return (
    <li id={item.id} className={`point-row${status ? ` point-row--${status}` : ""}`}>
      {status === "na" ? (
        <span className="na-mark" aria-hidden="true">
          –
        </span>
      ) : (
        <label className="check">
          <input
            type="checkbox"
            checked={status === "done"}
            onChange={(event) => onStatusChange(event.target.checked ? "done" : null)}
            aria-label={`Done, and we can show the proof: ${point.title}`}
          />
          <span className="check-box" aria-hidden="true">
            <CheckIcon />
          </span>
        </label>
      )}
      <h3 className="point-heading">
        <button
          type="button"
          className="point-toggle"
          aria-haspopup={isPhone ? "dialog" : undefined}
          aria-expanded={isPhone ? undefined : view !== null}
          aria-controls={view ? detailId : undefined}
          onClick={onOpen}
        >
          <span className="point-text">
            <span className="point-title">{point.title}</span>
            <PointTag point={point} status={status} />
          </span>
          <Chevron className="icon point-chevron" />
        </button>
      </h3>
      {view ? (
        <div className="point-detail" id={detailId}>
          <PointDetail
            item={item}
            status={status}
            view={view}
            idBase={detailId}
            showStepLink={showStepLink}
            onViewChange={onViewChange}
            onStatusChange={onStatusChange}
          />
        </div>
      ) : null}
    </li>
  );
}

function PointTag({ point, status }: { point: Point; status: PointStatus | undefined }) {
  if (status === "na") return <span className="tag">Does not apply to us</span>;
  if (point.onlyIf) return <span className="tag">{point.onlyIf}</span>;
  return null;
}

type PointDetailProps = {
  item: PointItem;
  status: PointStatus | undefined;
  view: PointView;
  idBase: string;
  showStepLink: boolean;
  onViewChange: (view: PointView) => void;
  onStatusChange: (status: PointStatus | null) => void;
};

function PointDetail({ item, status, view, idBase, showStepLink, onViewChange, onStatusChange }: PointDetailProps) {
  const { point, track, entry } = item;
  return (
    <>
      <p className="point-summary">{point.summary}</p>
      <p className="point-owner">
        <UserIcon />
        <span>
          <span className="point-owner-label">Owner</span> {point.owner}
        </span>
      </p>
      <ViewTabs idBase={idBase} view={view} onChange={onViewChange} />
      <div
        className="point-panel"
        id={`${idBase}-panel`}
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`${idBase}-tab-${view}`}
      >
        {view === "why" ? <WhyView point={point} /> : <RealView point={point} />}
      </div>
      {status === "na" || point.onlyIf || showStepLink ? (
        <div className="point-foot">
          {status === "na" ? (
            <button type="button" className="link-button" onClick={() => onStatusChange(null)}>
              It applies to us
            </button>
          ) : point.onlyIf ? (
            <button type="button" className="link-button" onClick={() => onStatusChange("na")}>
              Does not apply to us
            </button>
          ) : null}
          {showStepLink ? (
            <Link className="point-step-link" to={`${track.path}/${entry.step.id}`}>
              See the full step in the {track.name} track
              <ArrowRightIcon />
            </Link>
          ) : null}
        </div>
      ) : null}
    </>
  );
}

const viewTabs: { view: PointView; label: string }[] = [
  { view: "why", label: "Why it matters" },
  { view: "real", label: "Make it real" },
];

function tabForKey(key: string, view: PointView): PointView | null {
  if (key === "Home") return "why";
  if (key === "End") return "real";
  if (key === "ArrowLeft" || key === "ArrowRight") return view === "why" ? "real" : "why";
  return null;
}

function ViewTabs({ idBase, view, onChange }: { idBase: string; view: PointView; onChange: (view: PointView) => void }) {
  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const target = tabForKey(event.key, view);
    if (!target) return;
    event.preventDefault();
    onChange(target);
    document.getElementById(`${idBase}-tab-${target}`)?.focus();
  }

  return (
    <div className="tabs" role="tablist" aria-label="Show">
      {viewTabs.map((tab) => (
        <button
          key={tab.view}
          type="button"
          role="tab"
          id={`${idBase}-tab-${tab.view}`}
          aria-selected={view === tab.view}
          aria-controls={`${idBase}-panel`}
          tabIndex={view === tab.view ? 0 : -1}
          onClick={() => onChange(tab.view)}
          onKeyDown={onKeyDown}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

function WhyView({ point }: { point: Point }) {
  return (
    <dl className="details">
      <div className="detail">
        <dt>Why we need it</dt>
        <dd>{point.why}</dd>
      </div>
      <div className="detail detail--risk">
        <dt>If we miss it</dt>
        <dd>{point.ifMissed}</dd>
      </div>
      <div className="detail detail--example">
        <dt>Real example</dt>
        <dd>{point.example}</dd>
      </div>
      <div className="detail">
        <dt>How it helps when live</dt>
        <dd>{point.gain}</dd>
      </div>
      {point.note ? (
        <div className="detail detail--note">
          <dt>Good to know</dt>
          <dd>{point.note}</dd>
        </div>
      ) : null}
    </dl>
  );
}

function RealView({ point }: { point: Point }) {
  const { onCloud, avoid } = point;
  return (
    <div className="real">
      <dl className="real-list">
        <div className="real-item real-item--key">
          <dt>
            <CheckIcon />
            Good enough means
          </dt>
          <dd>{point.goodEnough}</dd>
        </div>
        <div className="real-item">
          <dt>
            <ClockIcon />
            How often
          </dt>
          <dd>{point.howOften}</dd>
        </div>
        <div className="real-item">
          <dt>
            <ProofIcon />
            Proof to keep
          </dt>
          <dd>{point.proof}</dd>
        </div>
      </dl>
      {onCloud ? <OnCloud services={onCloud} avoid={typeof avoid === "object" ? avoid : undefined} /> : null}
      {typeof avoid === "string" ? (
        <div className="avoid">
          <p className="avoid-label">
            <AlertIcon />
            Avoid in production
          </p>
          <p>{avoid}</p>
        </div>
      ) : null}
    </div>
  );
}

const clouds: { key: keyof CloudServices; name: string }[] = [
  { key: "azure", name: "Azure" },
  { key: "aws", name: "AWS" },
  { key: "gcp", name: "Google Cloud" },
];

const cloudOptions: { key: CloudChoice; name: string }[] = [...clouds, { key: "all", name: "Show all" }];

function OnCloud({ services, avoid }: { services: CloudServices; avoid?: CloudServices }) {
  const { cloud, setCloud } = useCloudChoice();
  const [picking, setPicking] = useState(false);
  const changeRef = useRef<HTMLButtonElement>(null);
  const chosen = useRef(false);

  useEffect(() => {
    if (!chosen.current) return;
    chosen.current = false;
    changeRef.current?.focus();
  });

  function choose(choice: CloudChoice) {
    chosen.current = true;
    setPicking(false);
    setCloud(choice);
  }

  const shown = cloud === null || cloud === "all" ? clouds : clouds.filter(({ key }) => key === cloud);
  const label = cloud === null ? "Which cloud do you use?" : cloud === "all" ? "On each cloud" : `On ${shown[0].name}`;

  return (
    <div className="on-cloud">
      <div className="on-cloud-head">
        <p className="on-cloud-label">{label}</p>
        {cloud === null ? null : (
          <button
            ref={changeRef}
            type="button"
            className="link-button"
            aria-expanded={picking}
            onClick={() => setPicking(!picking)}
          >
            Change
          </button>
        )}
      </div>
      {cloud === null || picking ? (
        <div className="cloud-picker" role="group" aria-label="Which cloud do you use?">
          {cloudOptions.map(({ key, name }) => (
            <button key={key} type="button" aria-pressed={cloud === key} onClick={() => choose(key)}>
              {name}
            </button>
          ))}
        </div>
      ) : null}
      {cloud === null ? null : (
        <dl className={`on-cloud-grid${shown.length === 1 ? " on-cloud-grid--one" : ""}`}>
          {shown.map(({ key, name }) => (
            <div key={key} className="on-cloud-item">
              <dt>{name}</dt>
              <dd>{services[key]}</dd>
              {avoid ? (
                <dd className="on-cloud-avoid">
                  <span>Avoid in production</span>
                  {avoid[key]}
                </dd>
              ) : null}
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

type PointSheetProps = {
  items: PointItem[];
  index: number;
  views: PointViews;
  showStepLink: boolean;
  statusOf: (item: PointItem) => PointStatus | undefined;
  onStatusChange: (item: PointItem, status: PointStatus | null) => void;
  onShow: (index: number) => void;
  onClose: () => void;
};

function PointSheet({ items, index, views, showStepLink, statusOf, onStatusChange, onShow, onClose }: PointSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const shownId = useRef<string | null>(null);
  const drag = useRef<{ y: number; dy: number } | null>(null);
  const item = index >= 0 ? items[index] : undefined;
  const itemId = item?.id;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!itemId) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
    shownId.current = itemId;
    bodyRef.current?.scrollTo({ top: 0 });
    titleRef.current?.focus();
  }, [itemId]);

  function handleClose() {
    if (itemId) onClose();
    const row = shownId.current ? document.getElementById(shownId.current) : null;
    row?.scrollIntoView({ block: "nearest" });
    row?.querySelector<HTMLElement>(".point-toggle")?.focus({ preventScroll: true });
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" || (event.target as Element).closest("button")) return;
    drag.current = { y: event.clientY, dy: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
    panelRef.current?.classList.add("is-dragging");
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current || !panelRef.current) return;
    drag.current.dy = Math.max(0, event.clientY - drag.current.y);
    panelRef.current.style.transform = `translateY(${drag.current.dy}px)`;
  }

  function endDrag() {
    const panel = panelRef.current;
    const distance = drag.current?.dy ?? 0;
    drag.current = null;
    if (!panel) return;
    if (distance > 96) dialogRef.current?.close();
    panel.classList.remove("is-dragging");
    panel.style.transform = "";
  }

  const status = item ? statusOf(item) : undefined;
  const view = item ? (views.views[item.id] ?? views.lastView) : "why";

  return (
    <dialog
      ref={dialogRef}
      className="psheet"
      aria-labelledby="psheet-title"
      onClose={handleClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      {item ? (
        <div ref={panelRef} className="psheet-panel" data-track={item.track.id}>
          <div
            className="psheet-head"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <span className="psheet-handle" aria-hidden="true" />
            <p className="psheet-count">
              Point {index + 1} of {items.length}
            </p>
            <button type="button" className="icon-button" aria-label="Close" onClick={() => dialogRef.current?.close()}>
              <CloseIcon />
            </button>
          </div>
          <div ref={bodyRef} className="psheet-body">
            {showStepLink ? (
              <p className="psheet-context">
                {item.track.name} · {item.entry.step.title}
              </p>
            ) : null}
            <h2 id="psheet-title" ref={titleRef} tabIndex={-1}>
              {item.point.title}
            </h2>
            <PointTag point={item.point} status={status} />
            <PointDetail
              item={item}
              status={status}
              view={view}
              idBase="psheet"
              showStepLink={showStepLink}
              onViewChange={(next) => views.setView(item.id, next)}
              onStatusChange={(next) => onStatusChange(item, next)}
            />
          </div>
          <div className="psheet-foot">
            <button
              type="button"
              className="done-toggle"
              aria-pressed={status === "done"}
              onClick={() => onStatusChange(item, status === "done" ? null : "done")}
            >
              <span className="check-box" aria-hidden="true">
                <CheckIcon />
              </span>
              <span>Done, and we can show the proof</span>
            </button>
            {index < items.length - 1 ? (
              <button type="button" className="btn btn-primary" onClick={() => onShow(index + 1)}>
                Next point
                <ArrowRightIcon />
              </button>
            ) : (
              <button type="button" className="btn btn-secondary" onClick={() => dialogRef.current?.close()}>
                Back to the list
              </button>
            )}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
