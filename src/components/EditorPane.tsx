import React, { useRef, useState } from "react";
import {
  AlertCircle,
  Boxes,
  ClipboardPaste,
  ExternalLink,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  WrapText,
} from "lucide-react";
import { ICON_CATALOG } from "../data/iconPack";
import { getMermaidDocsUrl } from "../utils/exportDiagram";

export interface DiagramError {
  kind: "syntax" | "chunk";
  title: string;
  message: string;
  line?: number;
}

interface EditorPaneProps {
  code: string;
  onChange: (next: string) => void;
  error: DiagramError | null;
  onResetToTemplate: () => void;
  onSaveLocal: () => void;
  justSaved: boolean;
  onOpenIcons: () => void;
}

const SNIPPETS = [
  { label: "Node", text: `\n  NEW["New Component"]` },
  {
    label: "Actor",
    text: `\n  ACTOR@{ icon: "logos:uml-actor", label: "Actor", pos: "b", h: 56 }`,
  },
  {
    label: "Subgraph",
    text: `\n  subgraph Layer["Layer Name"]\n    N1["Node A"] --> N2["Node B"]\n  end`,
  },
  {
    label: "Database",
    text: `\n  DB[("Database")]`,
  },
];

export const EditorPane: React.FC<EditorPaneProps> = ({
  code,
  onChange,
  error,
  onResetToTemplate,
  onSaveLocal,
  justSaved,
  onOpenIcons,
}) => {
  const gutterRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [softWrap, setSoftWrap] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 1024 : false
  );

  const lineCount = Math.max(1, code.split("\n").length);
  const docsUrl = getMermaidDocsUrl(code);

  const handleScroll = () => {
    if (gutterRef.current && textareaRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const insertSnippet = (snippet: string) => {
    onChange(`${code.trimEnd()}${snippet}`);
    textareaRef.current?.focus();
  };

  const jumpToLine = (lineNumber: number) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const lines = code.split("\n");
    const targetIdx = Math.max(0, Math.min(lines.length - 1, lineNumber - 1));
    let start = 0;
    for (let i = 0; i < targetIdx; i += 1) {
      start += lines[i].length + 1;
    }
    const end = start + lines[targetIdx].length;
    ta.focus();
    ta.setSelectionRange(start, end);
    const lineHeight = 24;
    ta.scrollTop = Math.max(0, targetIdx * lineHeight - ta.clientHeight / 3);
  };

  const handlePasteReplace = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text && text.trim()) {
        onChange(text);
        textareaRef.current?.focus();
      }
    } catch {
      textareaRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = `${code.slice(0, start)}  ${code.slice(end)}`;
      onChange(next);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    }
  };

  return (
    <section
      data-tour="editor"
      className="flex flex-col h-full bg-[#FAF9F7] text-stone-800"
    >
      {/* Editor Toolbar (Single horizontal-scroll strip on mobile, wrapped on desktop) */}
      <div className="px-2.5 lg:px-3 py-1.5 bg-[#F3F2EE] border-b border-stone-200 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar flex-nowrap lg:flex-wrap">
        <div className="flex items-center gap-1 flex-nowrap lg:flex-wrap shrink-0">
          <span className="hidden lg:inline text-[11px] font-medium text-stone-500 mr-1">Insert:</span>
          <button
            type="button"
            onClick={() => void handlePasteReplace()}
            title="Paste Mermaid code from clipboard"
            className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-stone-900 text-white text-xs font-medium shrink-0 transition"
          >
            <ClipboardPaste className="w-3 h-3" />
            <span>Paste</span>
          </button>
          {SNIPPETS.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => insertSnippet(s.text)}
              className="inline-flex items-center gap-1 px-2 py-1.5 lg:py-1 rounded bg-white hover:bg-stone-100 text-stone-700 text-xs font-medium border border-stone-200 shrink-0 transition"
            >
              <Plus className="w-3 h-3 text-stone-500" />
              {s.label}
            </button>
          ))}
          <button
            type="button"
            onClick={onOpenIcons}
            title="Insert AWS, GCP, Database, DevOps, or SaaS icon"
            className="inline-flex items-center gap-1.5 px-2 py-1.5 lg:py-1 rounded bg-white hover:bg-stone-100 text-stone-800 text-xs font-medium border border-stone-200 shrink-0 transition"
          >
            <Boxes className="w-3 h-3 text-stone-600" />
            <span>Icons</span>
            <span className="px-1 py-px rounded bg-[#F3F2EE] text-[10px] text-stone-500 tabular-nums">
              {ICON_CATALOG.length}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setSoftWrap((w) => !w)}
            title="Toggle line wrapping"
            className={`inline-flex items-center gap-1 px-2 py-1.5 lg:py-1 rounded text-xs font-medium border transition ${
              softWrap
                ? "bg-stone-900 text-white border-stone-900"
                : "bg-white hover:bg-stone-100 text-stone-600 border-stone-200"
            }`}
          >
            <WrapText className="w-3 h-3" />
            <span className="hidden sm:inline">Wrap</span>
          </button>

          <a
            href={docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Open Mermaid syntax reference for this diagram type"
            className="hidden lg:inline-flex items-center gap-1 px-2 py-1 rounded hover:bg-stone-200/70 text-stone-500 hover:text-stone-800 text-xs transition"
          >
            <span>Syntax docs</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <button
            type="button"
            onClick={onSaveLocal}
            title="Save draft to browser storage (Ctrl+S)"
            className="inline-flex items-center gap-1 px-2 py-1.5 lg:py-1 rounded bg-white hover:bg-stone-100 text-xs font-medium border border-stone-200 text-stone-700 transition"
          >
            <Save className="w-3 h-3 text-stone-500" />
            <span>{justSaved ? "Saved" : "Save"}</span>
          </button>

          <button
            type="button"
            onClick={onResetToTemplate}
            title="Reset code to starter template"
            className="inline-flex items-center gap-1 px-2 py-1.5 lg:py-1 rounded bg-white hover:bg-stone-100 text-xs font-medium border border-stone-200 text-stone-600 transition"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Code Editor with Synced Line Numbers */}
      <div className="relative flex-1 flex min-h-0 overflow-hidden">
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="w-8 lg:w-10 py-3 pr-1.5 lg:pr-2 text-right font-mono text-xs leading-6 text-stone-400 bg-[#F3F2EE]/70 border-r border-stone-200 select-none overflow-hidden shrink-0 tabular-nums"
        >
          {Array.from({ length: lineCount }, (_, idx) => {
            const num = idx + 1;
            const isErrorLine = error?.kind === "syntax" && error.line === num;
            return (
              <div
                key={num}
                className={isErrorLine ? "text-rose-700 font-semibold bg-rose-100/90 -mr-2 pr-2 rounded-l" : ""}
              >
                {num}
              </div>
            );
          })}
        </div>

        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => onChange(e.target.value)}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          aria-label="Mermaid diagram editor"
          className={`flex-1 w-full h-full p-3 bg-transparent text-stone-800 font-mono text-[16px] lg:text-[13px] leading-6 resize-none outline-none overflow-auto ${
            softWrap ? "whitespace-pre-wrap break-words" : "whitespace-pre"
          }`}
          placeholder="Write or paste Mermaid diagram syntax here..."
        />
      </div>

      {/* Non-blocking Structured Error Card */}
      {error && (
        <div
          role="alert"
          className="px-3.5 py-2.5 bg-rose-50/90 border-t border-rose-200 text-rose-900 text-xs flex items-start justify-between gap-3"
        >
          <div className="flex items-start gap-2 min-w-0">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-rose-900">{error.title}</span>
                <span className="px-1.5 py-0.5 rounded bg-white/80 border border-rose-200 text-[10px] font-medium text-rose-700">
                  Keeping last valid diagram
                </span>
              </div>
              <pre className="font-mono text-[11px] leading-relaxed text-rose-800 whitespace-pre-wrap break-words">
                {error.message}
              </pre>
            </div>
          </div>

          {error.kind === "chunk" ? (
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-medium shrink-0 transition"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reload page</span>
            </button>
          ) : (
            error.line && (
              <button
                type="button"
                onClick={() => jumpToLine(error.line!)}
                className="px-2.5 py-1 rounded-md bg-white hover:bg-rose-100/70 border border-rose-200 text-[11px] font-medium text-rose-800 shrink-0 transition"
              >
                Go to line {error.line}
              </button>
            )
          )}
        </div>
      )}
    </section>
  );
};
