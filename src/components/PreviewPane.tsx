import React, { useEffect, useState } from "react";
import { Expand, Grid, HelpCircle, ListChecks, Maximize2, Minimize2, ZoomIn, ZoomOut } from "lucide-react";
import { ACADEMIC_THEMES, AcademicTheme, FONT_CHOICES, FontChoice } from "../data/themes";
import type { LayoutEngine } from "../App";

interface PreviewPaneProps {
  svg: string;
  selectedTheme: AcademicTheme;
  onSelectTheme: (id: AcademicTheme["id"]) => void;
  selectedFont: FontChoice;
  onSelectFont: (id: FontChoice["id"]) => void;
  exportScale: 2 | 3 | 4;
  onSelectScale: (scale: 2 | 3 | 4) => void;
  layoutEngine: LayoutEngine;
  onSelectLayout: (layout: LayoutEngine) => void;
  legendEnabled: boolean;
  legendCount: number;
  onOpenLegend: () => void;
  onOpenHelp: () => void;
}

export const PreviewPane: React.FC<PreviewPaneProps> = ({
  svg,
  selectedTheme,
  onSelectTheme,
  selectedFont,
  onSelectFont,
  exportScale,
  onSelectScale,
  layoutEngine,
  onSelectLayout,
  legendEnabled,
  legendCount,
  onOpenLegend,
  onOpenHelp,
}) => {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragOrigin, setDragOrigin] = useState({ x: 0, y: 0 });
  const [showGrid, setShowGrid] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setDragging(true);
    setDragOrigin({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragging) return;
    setPan({ x: e.clientX - dragOrigin.x, y: e.clientY - dragOrigin.y });
  };

  const handleMouseUp = () => setDragging(false);

  const handleWheel = (e: React.WheelEvent) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setZoom((z) => Math.min(4, Math.max(0.25, +(z + delta).toFixed(2))));
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <section
      className={
        fullscreen
          ? "fixed inset-0 z-40 flex flex-col bg-white overflow-hidden"
          : "flex flex-col h-full bg-white relative overflow-hidden"
      }
    >
      {/* Top Styling Bar */}
      <div
        data-tour="style-bar"
        className="no-print px-3 py-1.5 bg-[#F7F6F3] border-b border-stone-200 flex items-center justify-between gap-2 flex-wrap z-10"
      >
        <div className="flex items-center gap-1 flex-wrap">
          <span className="text-[11px] font-medium text-stone-500 mr-1">Theme:</span>
          {ACADEMIC_THEMES.map((theme) => {
            const active = theme.id === selectedTheme.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => onSelectTheme(theme.id)}
                title={theme.description}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition ${
                  active
                    ? "bg-stone-900 text-white border-stone-900"
                    : "bg-white hover:bg-stone-100 text-stone-700 border-stone-200"
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full border border-black/15"
                  style={{ backgroundColor: theme.swatch }}
                />
                <span>{theme.name}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenLegend}
            title="Add a legend for line styles and colors"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition ${
              legendEnabled && legendCount > 0
                ? "bg-stone-900 text-white border-stone-900"
                : "bg-white hover:bg-stone-100 text-stone-700 border-stone-200"
            }`}
          >
            <ListChecks className="w-3.5 h-3.5" />
            <span>Legend</span>
            {legendEnabled && legendCount > 0 && (
              <span className="px-1 py-px rounded bg-white/20 text-[10px] tabular-nums">
                {legendCount}
              </span>
            )}
          </button>

          <select
            aria-label="Layout engine"
            value={layoutEngine}
            onChange={(e) => onSelectLayout(e.target.value as LayoutEngine)}
            title="Use Complex (ELK) for multi-tier VPC/subnet architectures"
            className="bg-white border border-stone-200 rounded-md px-2 py-1 text-xs font-medium text-stone-700 outline-none cursor-pointer hover:bg-stone-50"
          >
            <option value="dagre">Layout: Standard</option>
            <option value="elk">Layout: Complex (ELK)</option>
          </select>

          <select
            aria-label="Diagram font"
            value={selectedFont.id}
            onChange={(e) => onSelectFont(e.target.value as FontChoice["id"])}
            className="bg-white border border-stone-200 rounded-md px-2 py-1 text-xs font-medium text-stone-700 outline-none cursor-pointer hover:bg-stone-50"
          >
            {FONT_CHOICES.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>

          <select
            aria-label="PNG export scale"
            value={exportScale}
            onChange={(e) => onSelectScale(Number(e.target.value) as 2 | 3 | 4)}
            className="bg-white border border-stone-200 rounded-md px-2 py-1 text-xs font-medium text-stone-700 outline-none cursor-pointer hover:bg-stone-50 tabular-nums"
          >
            <option value={2}>2x (200 DPI)</option>
            <option value={3}>3x (300 DPI)</option>
            <option value={4}>4x (400 DPI)</option>
          </select>
        </div>
      </div>

      {/* Interactive Canvas */}
      <div
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        className={`flex-1 relative overflow-hidden flex items-center justify-center select-none ${
          showGrid ? "dot-grid" : "bg-white"
        } ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      >
        <div
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: "center center",
          }}
          className="print-canvas transition-transform duration-75 ease-out bg-white rounded-lg border border-stone-200 shadow-sm p-6 sm:p-8 w-[94%] max-w-[1180px] max-h-[92%] flex items-center justify-center overflow-visible"
        >
          {svg ? (
            <div
              className="diagram-svg-host w-full flex items-center justify-center [&>svg]:w-full [&>svg]:max-h-[74vh] [&>svg]:h-auto"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          ) : (
            <div className="text-sm text-stone-400 px-8 py-12">Rendering diagram...</div>
          )}
        </div>

        {/* Bottom-Right Canvas Controls (Excalidraw style) */}
        <div className="no-print absolute bottom-3.5 right-3.5 flex items-center gap-0.5 bg-[#F7F6F3] border border-stone-200 rounded-lg shadow-sm p-1 z-10">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.25, +(z - 0.15).toFixed(2)))}
            className="p-1.5 rounded hover:bg-stone-200/70 text-stone-700"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={resetView}
            className="text-xs font-mono font-medium text-stone-700 px-2 py-1 rounded hover:bg-stone-200/70 min-w-[48px] text-center tabular-nums"
            title="Reset zoom and position"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(4, +(z + 0.15).toFixed(2)))}
            className="p-1.5 rounded hover:bg-stone-200/70 text-stone-700"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <div className="w-px h-4 bg-stone-300 mx-0.5" />
          <button
            type="button"
            onClick={resetView}
            className="p-1.5 rounded hover:bg-stone-200/70 text-stone-700"
            title="Fit to screen"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setShowGrid((g) => !g)}
            className={`p-1.5 rounded transition ${
              showGrid ? "bg-stone-200 text-stone-900" : "hover:bg-stone-200/70 text-stone-600"
            }`}
            title="Toggle dot grid"
          >
            <Grid className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            className={`p-1.5 rounded transition ${
              fullscreen ? "bg-stone-900 text-white" : "hover:bg-stone-200/70 text-stone-700"
            }`}
            title={fullscreen ? "Exit fullscreen (Esc)" : "Fullscreen preview"}
          >
            {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Expand className="w-3.5 h-3.5" />}
          </button>
          <div className="w-px h-4 bg-stone-300 mx-0.5" />
          <button
            type="button"
            onClick={onOpenHelp}
            className="p-1.5 rounded hover:bg-stone-200/70 text-stone-700"
            title="Keyboard shortcuts & guide (?)"
          >
            <HelpCircle className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
