import React, { useRef } from "react";
import { AlertCircle, Plus, RotateCcw, Save } from "lucide-react";

interface EditorPaneProps {
  code: string;
  onChange: (next: string) => void;
  error: string | null;
  onResetToTemplate: () => void;
  onSaveLocal: () => void;
  justSaved: boolean;
}

const SNIPPETS = [
  { label: "+ Node", text: `\n  NEW["New Component"]` },
  {
    label: "+ Subgraph",
    text: `\n  subgraph Layer["Layer Name"]\n    N1["Node A"] --> N2["Node B"]\n  end`,
  },
  {
    label: "+ Database",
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
}) => {
  const gutterRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const lineCount = Math.max(1, code.split("\n").length);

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
    <section className="flex flex-col h-full bg-slate-950 text-slate-100 border-r border-slate-800">
      {/* Editor Toolbar */}
      <div className="px-3 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-1">
            Quick Add:
          </span>
          {SNIPPETS.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => insertSnippet(s.text)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition"
            >
              <Plus className="w-3 h-3 text-sky-400" />
              {s.label.replace("+ ", "")}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onSaveLocal}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-medium border border-slate-700 text-slate-200 transition"
            title="Save to browser storage"
          >
            <Save className="w-3.5 h-3.5 text-emerald-400" />
            <span>{justSaved ? "Saved!" : "Save"}</span>
          </button>
          <button
            type="button"
            onClick={onResetToTemplate}
            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-medium border border-slate-700 text-slate-300 transition"
            title="Reset code to current template"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Code Editor with Line Numbers */}
      <div className="relative flex-1 flex min-h-0 overflow-hidden">
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="w-11 py-3 pr-2.5 text-right font-mono text-xs leading-6 text-slate-500 bg-slate-900/60 border-r border-slate-800/80 select-none overflow-hidden shrink-0"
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
          className="flex-1 w-full h-full p-3 bg-transparent text-slate-100 font-mono text-xs sm:text-[13px] leading-6 resize-none outline-none overflow-auto whitespace-pre"
          placeholder="Write or paste Mermaid diagram syntax here..."
        />
      </div>

      {/* Syntax Error Bar */}
      {error && (
        <div className="px-3 py-2 bg-rose-950/90 border-t border-rose-800 text-rose-200 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <span className="font-semibold">Syntax issue (showing last valid preview): </span>
            <span className="font-mono text-rose-300 break-words">{error}</span>
          </div>
        </div>
      )}
    </section>
  );
};
