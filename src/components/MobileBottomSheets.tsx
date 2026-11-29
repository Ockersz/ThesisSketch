import React from "react";
import {
  Check,
  ClipboardCopy,
  Code2,
  Download,
  Eye,
  FileCode2,
  FileText,
  Image as ImageIcon,
  LayoutGrid,
  ListChecks,
  Printer,
  Share2,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { ACADEMIC_THEMES, AcademicTheme, FONT_CHOICES, FontChoice } from "../data/themes";
import type { DiagramLook, LayoutEngine } from "../App";

export type MobileTab = "preview" | "code";

interface MobileBottomNavProps {
  activeTab: MobileTab;
  onSelectTab: (tab: MobileTab) => void;
  onOpenTemplates: () => void;
  onOpenStyle: () => void;
  onOpenExport: () => void;
  legendActive: boolean;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
  onOpenTemplates,
  onOpenStyle,
  onOpenExport,
  legendActive,
}) => {
  return (
    <nav
      aria-label="Mobile workspace navigation"
      className="no-print lg:hidden shrink-0 bg-[#F7F6F3] border-t border-stone-200 px-1 pt-1 pb-[max(0.35rem,env(safe-area-inset-bottom))] grid grid-cols-5 gap-1 z-30"
    >
      <button
        type="button"
        onClick={() => onSelectTab("preview")}
        className={`flex flex-col items-center justify-center min-h-[48px] rounded-lg text-[11px] font-medium transition ${
          activeTab === "preview"
            ? "bg-stone-900 text-white"
            : "text-stone-600 hover:bg-stone-200/60"
        }`}
      >
        <Eye className="w-4 h-4 mb-0.5" />
        <span>Preview</span>
      </button>

      <button
        type="button"
        onClick={() => onSelectTab("code")}
        className={`flex flex-col items-center justify-center min-h-[48px] rounded-lg text-[11px] font-medium transition ${
          activeTab === "code"
            ? "bg-stone-900 text-white"
            : "text-stone-600 hover:bg-stone-200/60"
        }`}
      >
        <Code2 className="w-4 h-4 mb-0.5" />
        <span>Code</span>
      </button>

      <button
        type="button"
        onClick={onOpenTemplates}
        className="flex flex-col items-center justify-center min-h-[48px] rounded-lg text-[11px] font-medium text-stone-600 hover:bg-stone-200/60 transition"
      >
        <LayoutGrid className="w-4 h-4 mb-0.5" />
        <span>Templates</span>
      </button>

      <button
        type="button"
        onClick={onOpenStyle}
        className="relative flex flex-col items-center justify-center min-h-[48px] rounded-lg text-[11px] font-medium text-stone-600 hover:bg-stone-200/60 transition"
      >
        <SlidersHorizontal className="w-4 h-4 mb-0.5" />
        <span>Style</span>
        {legendActive && (
          <span className="absolute top-1.5 right-4 w-2 h-2 rounded-full bg-stone-900" />
        )}
      </button>

      <button
        type="button"
        onClick={onOpenExport}
        className="flex flex-col items-center justify-center min-h-[48px] rounded-lg text-[11px] font-medium text-stone-800 hover:bg-stone-200/60 transition"
      >
        <Download className="w-4 h-4 mb-0.5" />
        <span>Export</span>
      </button>
    </nav>
  );
};

interface MobileStyleSheetProps {
  open: boolean;
  onClose: () => void;
  selectedTheme: AcademicTheme;
  onSelectTheme: (id: AcademicTheme["id"]) => void;
  selectedFont: FontChoice;
  onSelectFont: (id: FontChoice["id"]) => void;
  exportScale: 2 | 3 | 4;
  onSelectScale: (scale: 2 | 3 | 4) => void;
  layoutEngine: LayoutEngine;
  onSelectLayout: (layout: LayoutEngine) => void;
  diagramLook: DiagramLook;
  onSelectLook: (look: DiagramLook) => void;
  legendEnabled: boolean;
  legendCount: number;
  onOpenLegend: () => void;
}

export const MobileStyleSheet: React.FC<MobileStyleSheetProps> = ({
  open,
  onClose,
  selectedTheme,
  onSelectTheme,
  selectedFont,
  onSelectFont,
  exportScale,
  onSelectScale,
  layoutEngine,
  onSelectLayout,
  diagramLook,
  onSelectLook,
  legendEnabled,
  legendCount,
  onOpenLegend,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden bg-stone-950/40 backdrop-blur-[1px] flex items-end"
      onClick={onClose}
    >
      <div
        className="w-full bg-white rounded-t-2xl border-t border-stone-200 shadow-xl max-h-[84dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 bg-[#F7F6F3] border-b border-stone-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-stone-900">Diagram style &amp; layout</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close style sheet"
            className="p-2 -mr-1 rounded-md text-stone-500 hover:bg-stone-200/70"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-4 overflow-y-auto pb-[max(1rem,env(safe-area-inset-bottom))]">
          {/* Theme */}
          <div>
            <div className="text-xs font-medium text-stone-500 mb-2">Theme</div>
            <div className="grid grid-cols-2 gap-2">
              {ACADEMIC_THEMES.map((theme) => {
                const active = theme.id === selectedTheme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => onSelectTheme(theme.id)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-xs font-medium text-left transition ${
                      active
                        ? "bg-stone-900 text-white border-stone-900"
                        : "bg-[#FAF9F7] text-stone-800 border-stone-200"
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: theme.swatch }}
                    />
                    <span className="truncate">{theme.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Layout Engine */}
          <div>
            <div className="text-xs font-medium text-stone-500 mb-2">Layout engine</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onSelectLayout("dagre")}
                className={`py-2.5 px-3 rounded-lg border text-xs font-medium transition ${
                  layoutEngine === "dagre"
                    ? "bg-stone-900 text-white border-stone-900"
                    : "bg-[#FAF9F7] text-stone-700 border-stone-200"
                }`}
              >
                Standard
              </button>
              <button
                type="button"
                onClick={() => onSelectLayout("elk")}
                className={`py-2.5 px-3 rounded-lg border text-xs font-medium transition ${
                  layoutEngine === "elk"
                    ? "bg-stone-900 text-white border-stone-900"
                    : "bg-[#FAF9F7] text-stone-700 border-stone-200"
                }`}
              >
                Complex (ELK)
              </button>
            </div>
          </div>

          {/* Drawing Style */}
          <div>
            <div className="text-xs font-medium text-stone-500 mb-2">Drawing style</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onSelectLook("classic")}
                className={`py-2.5 px-3 rounded-lg border text-xs font-medium transition ${
                  diagramLook === "classic"
                    ? "bg-stone-900 text-white border-stone-900"
                    : "bg-[#FAF9F7] text-stone-700 border-stone-200"
                }`}
              >
                Classic
              </button>
              <button
                type="button"
                onClick={() => onSelectLook("handDrawn")}
                className={`py-2.5 px-3 rounded-lg border text-xs font-medium transition ${
                  diagramLook === "handDrawn"
                    ? "bg-stone-900 text-white border-stone-900"
                    : "bg-[#FAF9F7] text-stone-700 border-stone-200"
                }`}
              >
                Hand-drawn
              </button>
            </div>
          </div>

          {/* Font & DPI */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="text-xs font-medium text-stone-500 mb-1.5">Font</div>
              <select
                aria-label="Mobile diagram font"
                value={selectedFont.id}
                onChange={(e) => onSelectFont(e.target.value as FontChoice["id"])}
                className="w-full bg-[#FAF9F7] border border-stone-200 rounded-lg px-2.5 py-2 text-xs font-medium text-stone-800 outline-none"
              >
                {FONT_CHOICES.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="text-xs font-medium text-stone-500 mb-1.5">PNG DPI</div>
              <select
                aria-label="Mobile PNG export scale"
                value={exportScale}
                onChange={(e) => onSelectScale(Number(e.target.value) as 2 | 3 | 4)}
                className="w-full bg-[#FAF9F7] border border-stone-200 rounded-lg px-2.5 py-2 text-xs font-medium text-stone-800 outline-none tabular-nums"
              >
                <option value={2}>2x (200 DPI)</option>
                <option value={3}>3x (300 DPI)</option>
                <option value={4}>4x (400 DPI)</option>
              </select>
            </div>
          </div>

          {/* Legend */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenLegend();
            }}
            className="w-full flex items-center justify-between px-3.5 py-3 rounded-lg border border-stone-200 bg-[#FAF9F7] text-xs font-medium text-stone-800"
          >
            <span className="inline-flex items-center gap-2">
              <ListChecks className="w-4 h-4 text-stone-600" />
              <span>Diagram legend</span>
            </span>
            <span className="text-stone-500">
              {legendEnabled && legendCount > 0 ? `${legendCount} active` : "Off"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface MobileExportSheetProps {
  open: boolean;
  onClose: () => void;
  exportScale: 2 | 3 | 4;
  pngCopied: boolean;
  shareCopied: boolean;
  onShareImage: () => void;
  onCopyPng: () => void;
  onExportPngWhite: () => void;
  onExportPngTransparent: () => void;
  onExportSvg: () => void;
  onExportMmd: () => void;
  onPrintPdf: () => void;
  onShareLink: () => void;
  onOpenLatex: () => void;
  onCopyMarkdown: () => void;
}

export const MobileExportSheet: React.FC<MobileExportSheetProps> = ({
  open,
  onClose,
  exportScale,
  pngCopied,
  shareCopied,
  onShareImage,
  onCopyPng,
  onExportPngWhite,
  onExportPngTransparent,
  onExportSvg,
  onExportMmd,
  onPrintPdf,
  onShareLink,
  onOpenLatex,
  onCopyMarkdown,
}) => {
  if (!open) return null;

  const dpiLabel = exportScale === 3 ? "300 DPI" : exportScale === 4 ? "400 DPI" : "200 DPI";

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden bg-stone-950/40 backdrop-blur-[1px] flex items-end"
      onClick={onClose}
    >
      <div
        className="w-full bg-white rounded-t-2xl border-t border-stone-200 shadow-xl max-h-[85dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 bg-[#F7F6F3] border-b border-stone-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-stone-900">Export &amp; share ({dpiLabel})</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export sheet"
            className="p-2 -mr-1 rounded-md text-stone-500 hover:bg-stone-200/70"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-3 overflow-y-auto pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={() => {
              onShareImage();
              onClose();
            }}
            className="w-full py-3 px-4 rounded-xl bg-stone-900 text-white text-xs font-medium flex items-center justify-center gap-2"
          >
            <Share2 className="w-4 h-4" />
            <span>Share / Save PNG image</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onCopyPng}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-stone-200 bg-[#FAF9F7] text-xs font-medium text-stone-800"
            >
              {pngCopied ? (
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <ClipboardCopy className="w-4 h-4 text-stone-600 shrink-0" />
              )}
              <span>{pngCopied ? "Copied PNG" : "Copy PNG"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onExportPngWhite();
                onClose();
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-stone-200 bg-[#FAF9F7] text-xs font-medium text-stone-800"
            >
              <ImageIcon className="w-4 h-4 text-stone-600 shrink-0" />
              <span>PNG (white)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onExportPngTransparent();
                onClose();
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-stone-200 bg-[#FAF9F7] text-xs font-medium text-stone-800"
            >
              <ImageIcon className="w-4 h-4 text-stone-600 shrink-0" />
              <span>PNG (clear)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onExportSvg();
                onClose();
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-stone-200 bg-[#FAF9F7] text-xs font-medium text-stone-800"
            >
              <FileCode2 className="w-4 h-4 text-stone-600 shrink-0" />
              <span>Vector SVG</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onPrintPdf();
                onClose();
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-stone-200 bg-[#FAF9F7] text-xs font-medium text-stone-800"
            >
              <Printer className="w-4 h-4 text-stone-600 shrink-0" />
              <span>Print / PDF</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onExportMmd();
                onClose();
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-stone-200 bg-[#FAF9F7] text-xs font-medium text-stone-800"
            >
              <Code2 className="w-4 h-4 text-stone-600 shrink-0" />
              <span>Source (.mmd)</span>
            </button>

            <button
              type="button"
              onClick={onShareLink}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-stone-200 bg-[#FAF9F7] text-xs font-medium text-stone-800"
            >
              {shareCopied ? (
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <Share2 className="w-4 h-4 text-stone-600 shrink-0" />
              )}
              <span>{shareCopied ? "Copied link" : "Copy link"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenLatex();
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-stone-200 bg-[#FAF9F7] text-xs font-medium text-stone-800"
            >
              <FileText className="w-4 h-4 text-stone-600 shrink-0" />
              <span>LaTeX snippet</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onCopyMarkdown();
              onClose();
            }}
            className="w-full py-2.5 px-3 rounded-lg border border-stone-200 bg-white text-xs font-medium text-stone-700"
          >
            Copy Markdown code block
          </button>
        </div>
      </div>
    </div>
  );
};
