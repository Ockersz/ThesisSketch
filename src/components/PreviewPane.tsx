import React, { useState } from "react";
import { Grid, Maximize2, Palette, Type, ZoomIn, ZoomOut } from "lucide-react";
import { ACADEMIC_THEMES, AcademicTheme, FONT_CHOICES, FontChoice } from "../data/themes";

interface PreviewPaneProps {
  svg: string;
  selectedTheme: AcademicTheme;
  onSelectTheme: (id: AcademicTheme["id"]) => void;
  selectedFont: FontChoice;
  onSelectFont: (id: FontChoice["id"]) => void;
  exportScale: 2 | 3 | 4;
  onSelectScale: (scale: 2 | 3 | 4) => void;
}

export const PreviewPane: React.FC<PreviewPaneProps> = ({
  svg,
  selectedTheme,
  onSelectTheme,
  selectedFont,
  onSelectFont,
  exportScale,
  onSelectScale,
}) => {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragOrigin, setDragOrigin] = useState({ x: 0, y: 0 });
  const [showGrid, setShowGrid] = useState(true);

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

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <section className="flex flex-col h-full bg-slate-100 relative overflow-hidden">
      {/* Top Styling Bar */}
      <div className="px-3 py-2 bg-white border-b border-slate-200 flex items-center justify-between gap-2 flex-wrap z-10">
        {/* Academic Themes */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 mr-1">
            <Palette className="w-3.5 h-3.5" />
            Theme:
          </span>
          {ACADEMIC_THEMES.map((theme) => {
            const active = theme.id === selectedTheme.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => onSelectTheme(theme.id)}
                title={theme.description}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition ${
                  active
                    ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                    : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-slate-300"
                  style={{ backgroundColor: theme.swatch[0] }}
                />
                <span>{theme.name}</span>
              </button>
            );
          })}
        </div>

        {/* Font + DPI Controls */}
        <div className="flex items-center gap-2">
          <label className="inline-flex items-center gap-1 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1">
            <Type className="w-3.5 h-3.5 text-slate-400" />
            <select
              aria-label="Diagram font"
              value={selectedFont.id}
              onChange={(e) => onSelectFont(e.target.value as FontChoice["id"])}
              className="bg-transparent text-xs font-medium text-slate-700 outline-none cursor-pointer"
            >
              {FONT_CHOICES.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>

          <label className="inline-flex items-center gap-1 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1">
            <span className="text-slate-400 font-medium">PNG:</span>
            <select
              aria-label="PNG export scale"
              value={exportScale}
              onChange={(e) => onSelectScale(Number(e.target.value) as 2 | 3 | 4)}
              className="bg-transparent text-xs font-semibold text-slate-700 outline-none cursor-pointer"
            >
              <option value={2}>2x (200 DPI)</option>
              <option value={3}>3x (300 DPI)</option>
              <option value={4}>4x (400 DPI)</option>
            </select>
          </label>
        </div>
      </div>

      {/* Interactive Canvas */}
      <div
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className={`flex-1 relative overflow-hidden flex items-center justify-center select-none ${
          showGrid ? "dot-grid" : "bg-white"
        } ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      >
        <div
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: "center center",
          }}
          className="transition-transform duration-75 ease-out bg-white rounded-2xl shadow-lg border border-slate-200/90 p-6 sm:p-8 w-[88%] max-w-[820px] max-h-[90%] flex items-center justify-center overflow-visible"
        >
          {svg ? (
            <div
              className="diagram-svg-host w-full flex items-center justify-center [&>svg]:w-full [&>svg]:max-h-[64vh] [&>svg]:h-auto"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          ) : (
            <div className="text-sm text-slate-400 px-8 py-12">Rendering diagram...</div>
          )}
        </div>

        {/* Floating Zoom Controls */}
        <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-white/95 backdrop-blur border border-slate-200 rounded-xl shadow-md p-1 z-10">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.4, +(z - 0.15).toFixed(2)))}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-700"
            title="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono font-semibold text-slate-600 px-1.5 min-w-[46px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.15).toFixed(2)))}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-700"
            title="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <div className="w-px h-4 bg-slate-200 mx-0.5" />
          <button
            type="button"
            onClick={resetView}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-700"
            title="Reset zoom & pan"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setShowGrid((g) => !g)}
            className={`p-1.5 rounded-lg transition ${
              showGrid ? "bg-sky-50 text-sky-600" : "hover:bg-slate-100 text-slate-600"
            }`}
            title="Toggle background grid"
          >
            <Grid className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
