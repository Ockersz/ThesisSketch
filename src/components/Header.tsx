import React, { useEffect, useRef, useState } from "react";
import {
  Bookmark,
  Check,
  ChevronDown,
  ClipboardCopy,
  Code2,
  Copy,
  Download,
  FileCode2,
  FileText,
  Image as ImageIcon,
  LayoutGrid,
  Printer,
  Share2,
  Star,
} from "lucide-react";

interface HeaderProps {
  title: string;
  onTitleChange: (next: string) => void;
  templateCount: number;
  savedCount: number;
  onOpenTemplates: () => void;
  onOpenSaved: () => void;
  onOpenAiPrompt: () => void;
  onOpenLatex: () => void;
  onShareLink: () => void;
  shareCopied: boolean;
  onCopyPng: () => void;
  pngCopied: boolean;
  onExportPngWhite: () => void;
  onExportPngTransparent: () => void;
  onExportSvg: () => void;
  onExportMmd: () => void;
  onPrintPdf: () => void;
  onCopySvg: () => void;
  onCopyMarkdown: () => void;
  exportScale: 2 | 3 | 4;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  onTitleChange,
  templateCount,
  savedCount,
  onOpenTemplates,
  onOpenSaved,
  onOpenAiPrompt,
  onOpenLatex,
  onShareLink,
  shareCopied,
  onCopyPng,
  pngCopied,
  onExportPngWhite,
  onExportPngTransparent,
  onExportSvg,
  onExportMmd,
  onPrintPdf,
  onCopySvg,
  onCopyMarkdown,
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
    <>
      {/* Dedicated Slim Mobile Header (< lg) */}
      <header className="no-print flex lg:hidden h-12 bg-[#F7F6F3] text-stone-900 border-b border-stone-200 px-3 items-center justify-between gap-2 shrink-0 z-30">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <svg
            width="22"
            height="22"
            viewBox="0 0 32 32"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="6" fill="#18181B" />
            <path
              d="M9 10h14M16 10v12M10 22h12"
              stroke="#FAFAF9"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="text"
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            aria-label="Diagram title"
            className="flex-1 min-w-0 bg-transparent focus:bg-white text-sm font-medium text-stone-800 px-2 py-1 rounded-md border border-transparent focus:border-stone-300 outline-none truncate transition"
            placeholder="Untitled diagram"
          />
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenAiPrompt}
            title="Copy AI Prompt"
            aria-label="AI Prompt"
            className="inline-flex items-center gap-1.5 h-9 px-2.5 rounded-md bg-white hover:bg-stone-100 text-stone-700 text-xs font-medium border border-stone-200 transition"
          >
            <FileText className="w-4 h-4 text-stone-600" />
            <span>AI</span>
          </button>
          <button
            type="button"
            onClick={onOpenSaved}
            title="Saved drafts"
            aria-label="Saved drafts"
            className="inline-flex items-center gap-1.5 h-9 px-2.5 rounded-md bg-white hover:bg-stone-100 text-stone-700 text-xs font-medium border border-stone-200 transition"
          >
            <Bookmark className="w-4 h-4 text-stone-600" />
            {savedCount > 0 && (
              <span className="text-[11px] font-mono text-stone-500 tabular-nums">
                {savedCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Desktop Header (lg+) */}
      <header className="no-print hidden lg:flex h-12 bg-[#F7F6F3] text-stone-900 border-b border-stone-200 px-3 sm:px-4 items-center justify-between gap-2 shrink-0 z-30">
      {/* Left: Geometric mark + Diagram Title */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex items-center gap-2 shrink-0">
          <svg
            width="22"
            height="22"
            viewBox="0 0 32 32"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="6" fill="#18181B" />
            <path
              d="M9 10h14M16 10v12M10 22h12"
              stroke="#FAFAF9"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-semibold tracking-tight text-sm text-stone-900 hidden sm:inline">
            ThesisSketch
          </span>
        </div>

        <span className="text-stone-300 hidden sm:inline">/</span>

        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          aria-label="Diagram title"
          className="bg-transparent hover:bg-stone-200/60 focus:bg-white text-xs sm:text-sm font-medium text-stone-800 px-2 py-1 rounded-md border border-transparent focus:border-stone-300 outline-none w-36 sm:w-60 truncate transition"
          placeholder="Untitled diagram"
        />
      </div>

      {/* Right: Workspace & Export Actions */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          data-tour="templates"
          onClick={onOpenTemplates}
          title="Browse templates (Ctrl+K)"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-stone-100 text-stone-800 text-xs font-medium border border-stone-200 transition"
        >
          <LayoutGrid className="w-3.5 h-3.5 text-stone-600" />
          <span>Templates</span>
          <span className="hidden md:inline text-[11px] font-mono text-stone-500 tabular-nums">
            {templateCount}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenSaved}
          title="Saved drafts in browser storage"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-stone-100 text-stone-700 text-xs font-medium border border-stone-200 transition"
        >
          <Bookmark className="w-3.5 h-3.5 text-stone-500" />
          <span className="hidden lg:inline">Saved</span>
          {savedCount > 0 && (
            <span className="text-[11px] font-mono text-stone-500 tabular-nums">
              {savedCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onShareLink}
          title="Copy shareable link"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-stone-100 text-stone-700 text-xs font-medium border border-stone-200 transition"
        >
          {shareCopied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden md:inline text-emerald-700">Copied link</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5 text-stone-500" />
              <span className="hidden md:inline">Share</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onOpenAiPrompt}
          title="Copy ready-to-use AI prompt for ChatGPT, Claude, or Gemini"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-stone-100 text-stone-700 text-xs font-medium border border-stone-200 transition"
        >
          <FileText className="w-3.5 h-3.5 text-stone-500" />
          <span className="hidden sm:inline">AI Prompt</span>
        </button>

        <button
          type="button"
          onClick={onOpenLatex}
          title="LaTeX figure snippet"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-stone-100 text-stone-700 text-xs font-medium border border-stone-200 transition"
        >
          <Code2 className="w-3.5 h-3.5 text-stone-500" />
          <span className="hidden sm:inline">LaTeX</span>
        </button>

        <div className="h-4 w-px bg-stone-300 mx-0.5 hidden sm:block" />

        {/* Copy PNG directly to clipboard */}
        <button
          type="button"
          data-tour="export"
          onClick={onCopyPng}
          title="Copy high-DPI PNG to clipboard for Word or Google Docs (Ctrl+Shift+C)"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium transition"
        >
          {pngCopied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Copied PNG</span>
            </>
          ) : (
            <>
              <ClipboardCopy className="w-3.5 h-3.5" />
              <span>Copy PNG</span>
            </>
          )}
        </button>

        {/* Export Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setExportOpen((prev) => !prev)}
            title="Download diagram files"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-white hover:bg-stone-100 text-stone-800 text-xs font-medium border border-stone-200 transition"
          >
            <Download className="w-3.5 h-3.5 text-stone-600" />
            <span className="hidden sm:inline">Export</span>
            <ChevronDown className="w-3 h-3 text-stone-500" />
          </button>

          {exportOpen && (
            <div className="absolute right-0 mt-1.5 w-60 rounded-lg bg-white text-stone-800 shadow-lg border border-stone-200 py-1 z-50">
              <div className="px-3 py-1.5 text-[11px] font-medium text-stone-400 border-b border-stone-100">
                Download ({dpiLabel})
              </div>
              <button
                type="button"
                onClick={() => {
                  setExportOpen(false);
                  onExportPngWhite();
                }}
                className="w-full px-3 py-2 text-left text-xs hover:bg-stone-50 flex items-center gap-2.5"
              >
                <ImageIcon className="w-4 h-4 text-stone-500 shrink-0" />
                <div>
                  <div className="font-medium text-stone-900">PNG (white background)</div>
                  <div className="text-[11px] text-stone-500">For Word and Google Docs</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setExportOpen(false);
                  onExportPngTransparent();
                }}
                className="w-full px-3 py-2 text-left text-xs hover:bg-stone-50 flex items-center gap-2.5"
              >
                <ImageIcon className="w-4 h-4 text-stone-500 shrink-0" />
                <div>
                  <div className="font-medium text-stone-900">PNG (transparent)</div>
                  <div className="text-[11px] text-stone-500">For presentation slides</div>
                </div>
              </button>
              <div className="my-1 border-t border-stone-100" />
              <button
                type="button"
                onClick={() => {
                  setExportOpen(false);
                  onExportSvg();
                }}
                className="w-full px-3 py-2 text-left text-xs hover:bg-stone-50 flex items-center gap-2.5"
              >
                <FileCode2 className="w-4 h-4 text-stone-500 shrink-0" />
                <div>
                  <div className="font-medium text-stone-900">Vector SVG</div>
                  <div className="text-[11px] text-stone-500">Scalable vector for LaTeX</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setExportOpen(false);
                  onExportMmd();
                }}
                className="w-full px-3 py-2 text-left text-xs hover:bg-stone-50 flex items-center gap-2.5"
              >
                <Code2 className="w-4 h-4 text-stone-500 shrink-0" />
                <div>
                  <div className="font-medium text-stone-900">Mermaid source (.mmd)</div>
                  <div className="text-[11px] text-stone-500">Plain text diagram file</div>
                </div>
              </button>
              <div className="my-1 border-t border-stone-100" />
              <button
                type="button"
                onClick={() => {
                  setExportOpen(false);
                  onPrintPdf();
                }}
                className="w-full px-3 py-2 text-left text-xs hover:bg-stone-50 flex items-center gap-2.5"
              >
                <Printer className="w-4 h-4 text-stone-500 shrink-0" />
                <div>
                  <div className="font-medium text-stone-900">Print / Save as PDF</div>
                  <div className="text-[11px] text-stone-500">Vector PDF via browser print</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setExportOpen(false);
                  onCopySvg();
                }}
                className="w-full px-3 py-2 text-left text-xs hover:bg-stone-50 flex items-center gap-2.5"
              >
                <Copy className="w-4 h-4 text-stone-500 shrink-0" />
                <div>
                  <div className="font-medium text-stone-900">Copy SVG code</div>
                  <div className="text-[11px] text-stone-500">Vector markup to clipboard</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setExportOpen(false);
                  onCopyMarkdown();
                }}
                className="w-full px-3 py-2 text-left text-xs hover:bg-stone-50 flex items-center gap-2.5"
              >
                <FileText className="w-4 h-4 text-stone-500 shrink-0" />
                <div>
                  <div className="font-medium text-stone-900">Copy Markdown block</div>
                  <div className="text-[11px] text-stone-500">Fenced mermaid for GitHub / Notion</div>
                </div>
              </button>
            </div>
          )}
        </div>

        {/* Quiet GitHub Star Link */}
        <a
          href="https://github.com/Ockersz/ThesisSketch"
          target="_blank"
          rel="noopener noreferrer"
          title="Star ThesisSketch on GitHub"
          className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-stone-100 text-stone-700 text-xs font-medium border border-stone-200 transition"
        >
          <Star className="w-3.5 h-3.5 text-amber-500" />
          <span>Star</span>
        </a>
      </div>
    </header>
    </>
  );
};
