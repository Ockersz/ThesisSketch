import React, { useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { buildLatexSnippet } from "../utils/exportDiagram";

interface LatexModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  caption: string;
  onCaptionChange: (next: string) => void;
}

export const LatexModal: React.FC<LatexModalProps> = ({
  open,
  onClose,
  title,
  caption,
  onCaptionChange,
}) => {
  const [widthRatio, setWidthRatio] = useState("0.88");
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const snippet = buildLatexSnippet(title, caption, widthRatio);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">LaTeX Figure Snippet</h2>
            <p className="text-xs text-slate-500">
              Ready to paste into Overleaf or any LaTeX thesis chapter.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close LaTeX modal"
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Figure Caption
            </label>
            <input
              type="text"
              value={caption}
              onChange={(e) => onCaptionChange(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm outline-none focus:border-sky-500"
              placeholder="System architecture overview..."
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Width (\textwidth multiplier)
            </label>
            <select
              value={widthRatio}
              onChange={(e) => setWidthRatio(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm outline-none focus:border-sky-500 bg-white"
            >
              <option value="0.70">0.70\textwidth (Compact)</option>
              <option value="0.88">0.88\textwidth (Standard Thesis)</option>
              <option value="1.00">1.00\textwidth (Full Column Width)</option>
            </select>
          </div>

          <pre className="p-4 rounded-xl bg-slate-950 text-sky-300 font-mono text-xs leading-relaxed overflow-x-auto">
            {snippet}
          </pre>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold transition"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? "Copied Snippet!" : "Copy LaTeX"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
