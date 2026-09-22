"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ActivityPanel, ClosingQueuePanel, HotEventsPanel, PipelinePanel, TimelinePanel, TodayPanel } from "./dashboard-panels";

type PanelId = "today" | "activity" | "hot-events" | "closing-queue" | "pipeline";

type PanelLayout = {
  id: PanelId;
  columns: number;
};

const storageKey = "control-tower-dashboard-layout-v2";
const gap = 16;

const defaultLayout: PanelLayout[] = [
  { id: "today", columns: 1 },
  { id: "activity", columns: 1 },
  { id: "hot-events", columns: 1 },
  { id: "closing-queue", columns: 1 },
  { id: "pipeline", columns: 2 },
];

const panels = {
  today: TodayPanel,
  activity: ActivityPanel,
  "hot-events": HotEventsPanel,
  "closing-queue": ClosingQueuePanel,
  pipeline: PipelinePanel,
};

function isLayout(value: unknown): value is PanelLayout[] {
  if (!Array.isArray(value) || value.length !== defaultLayout.length) return false;
  const ids = new Set<PanelId>();

  return value.every((item) => {
    if (!item || typeof item !== "object") return false;
    const layout = item as Partial<PanelLayout>;
    const validId = typeof layout.id === "string" && layout.id in panels && !ids.has(layout.id as PanelId);
    if (validId) ids.add(layout.id as PanelId);
    return validId && Number.isInteger(layout.columns) && layout.columns! >= 1 && layout.columns! <= 2;
  });
}

function savedLayout() {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(storageKey) ?? "null");
    return isLayout(parsed) ? parsed : defaultLayout;
  } catch {
    return defaultLayout;
  }
}

export function DashboardGrid() {
  const [layout, setLayout] = useState(defaultLayout);
  const layoutRef = useRef(defaultLayout);
  const [activeId, setActiveId] = useState<PanelId | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<PanelId | null>(null);
  const resizeStart = useRef<{ id: PanelId; x: number; columns: number } | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const nextLayout = savedLayout();
      layoutRef.current = nextLayout;
      setLayout(nextLayout);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function updateLayout(nextLayout: PanelLayout[], save = true) {
    layoutRef.current = nextLayout;
    setLayout(nextLayout);
    if (save) window.localStorage.setItem(storageKey, JSON.stringify(nextLayout));
  }

  function stopInteraction() {
    dragStart.current = null;
    resizeStart.current = null;
    setActiveId(null);
  }

  function startDrag(event: PointerEvent<HTMLButtonElement>, id: PanelId) {
    if (window.innerWidth < 1024) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStart.current = id;
    setActiveId(id);
  }

  function finishDrag(event: PointerEvent<HTMLButtonElement>) {
    const id = dragStart.current;
    if (!id) return;
    event.currentTarget.releasePointerCapture(event.pointerId);
    const target = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>("[data-panel-id]");
    const targetId = target?.dataset.panelId as PanelId | undefined;

    if (targetId && targetId !== id) {
      const from = layoutRef.current.findIndex((panel) => panel.id === id);
      const to = layoutRef.current.findIndex((panel) => panel.id === targetId);
      const nextLayout = [...layoutRef.current];
      const [moved] = nextLayout.splice(from, 1);
      nextLayout.splice(to, 0, moved);
      updateLayout(nextLayout);
    }
    stopInteraction();
  }

  function startResize(event: PointerEvent<HTMLButtonElement>, panel: PanelLayout) {
    if (window.innerWidth < 1024) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    resizeStart.current = { id: panel.id, x: event.clientX, columns: panel.columns };
    setActiveId(panel.id);
  }

  function resize(event: PointerEvent<HTMLButtonElement>) {
    const interaction = resizeStart.current;
    const grid = gridRef.current;
    if (!interaction || !grid) return;
    const columnWidth = (grid.getBoundingClientRect().width - gap * 2) / 3;
    const columns = Math.max(1, Math.min(2, interaction.columns + Math.round((event.clientX - interaction.x) / (columnWidth + gap))));
    updateLayout(layoutRef.current.map((panel) => panel.id === interaction.id ? { ...panel, columns } : panel), false);
  }

  function finishResize(event: PointerEvent<HTMLButtonElement>) {
    if (!resizeStart.current) return;
    event.currentTarget.releasePointerCapture(event.pointerId);
    updateLayout(layoutRef.current);
    stopInteraction();
  }

  function resetLayout() {
    const nextLayout = defaultLayout.map((panel) => ({ ...panel }));
    layoutRef.current = nextLayout;
    setLayout(nextLayout);
    window.localStorage.removeItem(storageKey);
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button type="button" className="dashboard-reset" onClick={resetLayout}>Reset layout</button>
      </div>
      <div ref={gridRef} className="dashboard-grid" onPointerLeave={() => activeId && !dragStart.current && setActiveId(null)}>
        {layout.map((panel) => {
          const Panel = panels[panel.id];
          return (
            <div key={panel.id} data-panel-id={panel.id} className={`dashboard-tile ${activeId === panel.id ? "dashboard-tile-active" : ""}`} style={{ "--panel-columns": panel.columns } as CSSProperties}>
              <Panel />
              <button type="button" className="dashboard-drag-handle" aria-label={`Move ${panel.id.replaceAll("-", " ")}`} onPointerDown={(event) => startDrag(event, panel.id)} onPointerUp={finishDrag}>Drag</button>
              <button type="button" className="dashboard-resize-handle" aria-label={`Resize ${panel.id.replaceAll("-", " ")}`} onPointerDown={(event) => startResize(event, panel)} onPointerMove={resize} onPointerUp={finishResize} />
            </div>
          );
        })}
      </div>
      <TimelinePanel />
    </div>
  );
}
