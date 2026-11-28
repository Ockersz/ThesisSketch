import React, { useState, useRef, useEffect } from "react";
import {
  Bookmark,
  Check,
  ChevronDown,
  Code2,
  Download,
  FileCode2,
  Image as ImageIcon,
  LayoutGrid,
  PenTool,
  Share2,
} from "lucide-react";

interface HeaderProps {
  title: string;
  onTitleChange: (next: string) => void;
  templateCount: number;
  savedCount: number;
  onOpenTemplates: () => void;
  onOpenSaved: () => void;
  onOpenLatex: () => void;
  onShareLink: () => void;
  shareCopied: boolean;
  onExportPngWhite: () => void;
  onExportPngTransparent: () => void;
  onExportSvg: () => void;
  onExportMmd: () => void;
  exportScale: 2 | 3 | 4;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  onTitleChange,
  templateCount,
  savedCount,
  onOpenTemplates,
  onOpenSaved,
  onOpenLatex,
  onShareLink,
  shareCopied,
  onExportPngWhite,
  onExportPngTransparent,
  onExportSvg,
  onExportMmd,
  exportScale,
}) => {
  const [exportOpen, setExportOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setExportOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const dpiLabel = exportScale === 3 ? "300 DPI" : exportScale === 4 ? "400 DPI" : "200 DPI";

  return (
    <header className="h-14 bg-slate-900 text-white border-b border-slate-800 px-4 flex items-center justify-between gap-3 shrink-0 z-30">
      {/* Left: Brand + Editable Diagram Title */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center shadow-sm">
            <PenTool className="w-4 h-4 text-white" />
          </div>
          <div className="hidden sm:block">
            <span className="font-bold tracking-tight text-base text-white">ThesisSketch</span>
          </div>
        </div>

        <span className="text-slate-600 hidden sm:inline">/</span>

        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          aria-label="Diagram title"
          className="bg-slate-800/70 hover:bg-slate-800 focus:bg-slate-800 text-sm font-medium text-slate-100 px-2.5 py-1 rounded-md border border-transparent focus:border-sky-500 outline-none w-44 sm:w-64 truncate transition"
          placeholder="Untitled Thesis Diagram"
        />
      </div>

      {/* Right: Studio Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenTemplates}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs sm:text-sm font-medium border border-slate-700 transition"
        >
          <LayoutGrid className="w-4 h-4 text-sky-400" />
          <span>Templates</span>
          <span className="hidden md:inline-flex items-center px-1.5 py-0.5 text-[11px] rounded bg-sky-500/20 text-sky-300 font-semibold">
            {templateCount}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenSaved}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-medium border border-slate-700 transition"
          title="Saved diagrams in browser storage"
        >
          <Bookmark className="w-4 h-4 text-amber-400" />
          <span className="hidden lg:inline">Saved</span>
          {savedCount > 0 && (
            <span className="text-[11px] px-1.5 py-0.2 rounded-full bg-slate-700 text-slate-200">
              {savedCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onShareLink}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-medium border border-slate-700 transition"
          title="Copy shareable URL"
        >
          {shareCopied ? (
            <>
              <Check className="w-4 h-4 text-emerald-400" />
              <span className="hidden md:inline text-emerald-300">Copied!</span>
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4 text-slate-300" />
              <span className="hidden md:inline">Share</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onOpenLatex}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-medium border border-slate-700 transition"
          title="Generate LaTeX figure snippet"
        >
          <Code2 className="w-4 h-4 text-violet-400" />
          <span className="hidden sm:inline">LaTeX</span>
        </button>

        {/* Export Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setExportOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-semibold shadow-sm transition"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-80" />
          </button>

          {exportOpen && (
            <div className="absolute right-0 mt-2 w-60 rounded-xl bg-white text-slate-800 shadow-xl border border-slate-200 py-1.5 z-50">
              <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                High-Res Print ({dpiLabel})
              </div>
              <button
                type="button"
                onClick={() => {
                  setExportOpen(false);
                  onExportPngWhite();
                }}
                className="w-full px-3 py-2 text-left text-sm hover:bg-slate-100 flex items-center gap-2.5"
              >
                <ImageIcon className="w-4 h-4 text-sky-600" />
                <div>
                  <div className="font-medium">PNG (White Background)</div>
                  <div className="text-xs text-slate-500">Best for MS Word &amp; Google Docs</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setExportOpen(false);
                  onExportPngTransparent();
                }}
                className="w-full px-3 py-2 text-left text-sm hover:bg-slate-100 flex items-center gap-2.5"
              >
                <ImageIcon className="w-4 h-4 text-indigo-600" />
                <div>
                  <div className="font-medium">PNG (Transparent)</div>
                  <div className="text-xs text-slate-500">Best for slides &amp; dark decks</div>
                </div>
              </button>
              <div className="my-1 border-t border-slate-100" />
              <button
                type="button"
                onClick={() => {
                  setExportOpen(false);
                  onExportSvg();
                }}
                className="w-full px-3 py-2 text-left text-sm hover:bg-slate-100 flex items-center gap-2.5"
              >
                <FileCode2 className="w-4 h-4 text-emerald-600" />
                <div>
                  <div className="font-medium">Vector SVG</div>
                  <div className="text-xs text-slate-500">Infinite zoom for LaTeX &amp; Inkscape</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setExportOpen(false);
                  onExportMmd();
                }}
                className="w-full px-3 py-2 text-left text-sm hover:bg-slate-100 flex items-center gap-2.5"
              >
                <Code2 className="w-4 h-4 text-slate-600" />
                <div>
                  <div className="font-medium">Mermaid Source (.mmd)</div>
                  <div className="text-xs text-slate-500">Plain text diagram definition</div>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
