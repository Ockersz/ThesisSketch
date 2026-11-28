import React, { useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { buildLatexSnippet } from "../utils/exportDiagram";

interface LatexModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  caption: string;
  onCaptionChange: (next: string) => void;
  onCopiedSnippet?: () => void;
}

export const LatexModal: React.FC<LatexModalProps> = ({
  open,
  onClose,
  title,
  caption,
  onCaptionChange,
  onCopiedSnippet,
}) => {
  const [widthRatio, setWidthRatio] = useState("0.88");
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const snippet = buildLatexSnippet(title, caption, widthRatio);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(snippet);
    setCopied(true);
    onCopiedSnippet?.();
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/40 backdrop-blur-[1px] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl border border-stone-200 w-full max-w-xl overflow-hidden">
        <div className="px-5 py-3.5 bg-[#F7F6F3] border-b border-stone-200 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-stone-900">LaTeX figure snippet</h2>
            <p className="text-xs text-stone-500">
              Paste into Overleaf or any LaTeX document.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close LaTeX modal"
            className="p-1.5 rounded-md hover:bg-stone-200/70 text-stone-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              Figure caption
            </label>
            <input
              type="text"
              value={caption}
              onChange={(e) => onCaptionChange(e.target.value)}
              className="w-full px-3 py-1.5 rounded-md border border-stone-200 text-sm outline-none focus:border-stone-400"
              placeholder="System architecture overview..."
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              Width (\textwidth)
            </label>
            <select
              value={widthRatio}
              onChange={(e) => setWidthRatio(e.target.value)}
              className="w-full px-3 py-1.5 rounded-md border border-stone-200 text-sm outline-none focus:border-stone-400 bg-white"
            >
              <option value="0.70">0.70\textwidth (Compact)</option>
              <option value="0.88">0.88\textwidth (Standard report)</option>
              <option value="1.00">1.00\textwidth (Full width)</option>
            </select>
          </div>

          <pre className="p-3.5 rounded-lg bg-[#FAF9F7] border border-stone-200 text-stone-800 font-mono text-xs leading-relaxed overflow-x-auto">
            {snippet}
          </pre>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-md border border-stone-200 text-xs font-medium text-stone-700 hover:bg-stone-50"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied" : "Copy snippet"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
