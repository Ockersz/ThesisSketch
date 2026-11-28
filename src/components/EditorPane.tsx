import React, { useRef } from "react";
import { AlertCircle, Boxes, ExternalLink, Plus, RotateCcw, Save } from "lucide-react";
import { ICON_CATALOG } from "../data/iconPack";
import { getMermaidDocsUrl } from "../utils/exportDiagram";

interface EditorPaneProps {
  code: string;
  onChange: (next: string) => void;
  error: string | null;
  onResetToTemplate: () => void;
  onSaveLocal: () => void;
  justSaved: boolean;
  onOpenIcons: () => void;
}

const SNIPPETS = [
  { label: "Node", text: `\n  NEW["New Component"]` },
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
      {/* Editor Toolbar */}
      <div className="px-3 py-1.5 bg-[#F3F2EE] border-b border-stone-200 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1 flex-wrap">
          <span className="text-[11px] font-medium text-stone-500 mr-1">Insert:</span>
          {SNIPPETS.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => insertSnippet(s.text)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white hover:bg-stone-100 text-stone-700 text-xs font-medium border border-stone-200 transition"
            >
              <Plus className="w-3 h-3 text-stone-500" />
              {s.label}
            </button>
          ))}
          <button
            type="button"
            onClick={onOpenIcons}
            title="Insert AWS, GCP, Database, DevOps, or SaaS icon"
            className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-white hover:bg-stone-100 text-stone-800 text-xs font-medium border border-stone-200 transition"
          >
            <Boxes className="w-3 h-3 text-stone-600" />
            <span>Icons</span>
            <span className="px-1 py-px rounded bg-[#F3F2EE] text-[10px] text-stone-500 tabular-nums">
              {ICON_CATALOG.length}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <a
            href={docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Open Mermaid syntax reference for this diagram type"
            className="inline-flex items-center gap-1 px-2 py-1 rounded hover:bg-stone-200/70 text-stone-500 hover:text-stone-800 text-xs transition"
          >
            <span>Syntax docs</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <button
            type="button"
            onClick={onSaveLocal}
            title="Save draft to browser storage (Ctrl+S)"
            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white hover:bg-stone-100 text-xs font-medium border border-stone-200 text-stone-700 transition"
          >
            <Save className="w-3 h-3 text-stone-500" />
            <span>{justSaved ? "Saved" : "Save"}</span>
          </button>

          <button
            type="button"
            onClick={onResetToTemplate}
            title="Reset code to starter template"
            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white hover:bg-stone-100 text-xs font-medium border border-stone-200 text-stone-600 transition"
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
          className="w-10 py-3 pr-2 text-right font-mono text-xs leading-6 text-stone-400 bg-[#F3F2EE]/70 border-r border-stone-200 select-none overflow-hidden shrink-0 tabular-nums"
        >
          {Array.from({ length: lineCount }, (_, idx) => (
            <div key={idx + 1}>{idx + 1}</div>
          ))}
        </div>

        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => onChange(e.target.value)}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          aria-label="Mermaid diagram editor"
          className="flex-1 w-full h-full p-3 bg-transparent text-stone-800 font-mono text-xs sm:text-[13px] leading-6 resize-none outline-none overflow-auto whitespace-pre"
          placeholder="Write or paste Mermaid diagram syntax here..."
        />
      </div>

      {/* Non-blocking Inline Syntax Error Bar */}
      {error && (
        <div className="px-3 py-2 bg-rose-50 border-t border-rose-200 text-rose-800 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <span className="font-semibold">Syntax error (keeping last valid diagram): </span>
            <span className="font-mono text-rose-700 break-words">{error}</span>
          </div>
        </div>
      )}
    </section>
  );
};
