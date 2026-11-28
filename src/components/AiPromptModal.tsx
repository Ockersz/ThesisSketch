import React, { useMemo, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { buildAiPrompt } from "../utils/aiPrompt";

interface AiPromptModalProps {
  open: boolean;
  onClose: () => void;
}

export const AiPromptModal: React.FC<AiPromptModalProps> = ({ open, onClose }) => {
  const [userDescription, setUserDescription] = useState("");
  const [copied, setCopied] = useState(false);

  const promptText = useMemo(() => buildAiPrompt(userDescription), [userDescription]);

  if (!open) return null;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/40 backdrop-blur-[1px] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-xl shadow-xl border border-stone-200 w-full max-w-2xl max-h-[90dvh] sm:max-h-[86vh] flex flex-col overflow-hidden">
        <div className="px-5 py-3.5 bg-[#F7F6F3] border-b border-stone-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-stone-900">
              AI diagram prompt
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Copy this prompt into ChatGPT, Claude, or Gemini so it uses valid Mermaid syntax and bundled ThesisSketch icons.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI prompt modal"
            className="p-1.5 rounded-md hover:bg-stone-200/70 text-stone-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-3.5 overflow-y-auto flex-1">
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              Optional: describe the diagram you want (appended to the prompt)
            </label>
            <input
              type="text"
              value={userDescription}
              onChange={(e) => setUserDescription(e.target.value)}
              placeholder="e.g., AWS architecture with CloudFront, ECS Fargate, RDS Postgres, Redis, and OpenAI API"
              className="w-full px-3 py-1.5 rounded-md border border-stone-200 bg-[#FAF9F7] text-xs outline-none focus:border-stone-400"
            />
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={handleCopy}
              title="Copy prompt"
              className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white hover:bg-stone-100 border border-stone-200 text-xs font-medium text-stone-700 shadow-sm transition"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-stone-500" />
                  <span>Copy</span>
                </>
              )}
            </button>

            <pre className="p-3.5 pr-24 rounded-lg bg-[#FAF9F7] border border-stone-200 text-stone-800 font-mono text-[11px] leading-relaxed overflow-auto max-h-80 whitespace-pre-wrap">
              {promptText}
            </pre>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1">
            <span className="text-[11px] text-stone-500">
              Paste the Mermaid block into the Code editor and apply the recommended Theme / Layout.
            </span>
            <div className="flex items-center justify-end gap-2 shrink-0">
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
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied prompt</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy prompt</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
