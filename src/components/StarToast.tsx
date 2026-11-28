import React from "react";
import { Star, X } from "lucide-react";

interface StarToastProps {
  open: boolean;
  onDismiss: () => void;
}

export const StarToast: React.FC<StarToastProps> = ({ open, onDismiss }) => {
  if (!open) return null;

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-sm bg-white border border-stone-200 rounded-lg shadow-lg p-3.5 flex items-start gap-3">
      <div className="p-1.5 rounded-md bg-amber-50 border border-amber-200 text-amber-600 shrink-0">
        <Star className="w-4 h-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-xs font-semibold text-stone-900">
          Saved you some formatting time?
        </div>
        <p className="text-xs text-stone-500 mt-0.5 leading-relaxed">
          If ThesisSketch helped with your report or slides, consider starring the repo on GitHub.
        </p>
        <div className="mt-2.5 flex items-center gap-2">
          <a
            href="https://github.com/Ockersz/ThesisSketch"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onDismiss}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium"
          >
            <Star className="w-3 h-3 text-amber-400" />
            Star on GitHub
          </a>
          <button
            type="button"
            onClick={onDismiss}
            className="px-2 py-1 text-xs text-stone-500 hover:text-stone-800"
          >
            Not now
          </button>
        </div>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss"
        className="p-1 rounded hover:bg-stone-100 text-stone-400"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
