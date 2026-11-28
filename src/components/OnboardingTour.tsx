import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

interface TourStep {
  target: string;
  title: string;
  body: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    target: "templates",
    title: "1. Pick a starter template",
    body: "Open Templates to load Architecture, ER Diagram, Sequence, Gantt, or Methodology diagrams ready to customize.",
  },
  {
    target: "editor",
    title: "2. Edit the diagram code",
    body: "Change node labels or relationships on the left. The preview updates live as you type, and you can drag the center divider to resize.",
  },
  {
    target: "style-bar",
    title: "3. Switch themes and fonts",
    body: "Use IEEE Print for black-and-white bound reports, or switch fonts and PNG DPI scale before exporting.",
  },
  {
    target: "export",
    title: "4. Paste straight into Word or LaTeX",
    body: "Click Copy PNG to copy a high-DPI image directly to your clipboard, or use Export for SVG and LaTeX figure snippets.",
  },
];

interface OnboardingTourProps {
  open: boolean;
  onClose: () => void;
}

export const OnboardingTour: React.FC<OnboardingTourProps> = ({ open, onClose }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);

  const step = TOUR_STEPS[stepIndex];

  useEffect(() => {
    if (!open) {
      setStepIndex(0);
      return;
    }

    const updateRect = () => {
      const el = document.querySelector(`[data-tour="${step.target}"]`);
      if (el) {
        setRect(el.getBoundingClientRect());
      } else {
        setRect(null);
      }
    };

    updateRect();
    window.addEventListener("resize", updateRect);
    return () => window.removeEventListener("resize", updateRect);
  }, [open, step.target]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const isLast = stepIndex === TOUR_STEPS.length - 1;

  // Position popover safely near target element without going off-screen
  const popoverWidth = 320;
  let top = 80;
  let left = 24;

  if (rect) {
    const spaceBelow = window.innerHeight - rect.bottom;
    if (rect.height > 300) {
      // Large workspace pane (e.g. editor): anchor neatly near top-left inside view
      top = Math.max(76, rect.top + 28);
      left = Math.min(window.innerWidth - popoverWidth - 16, rect.left + 24);
    } else if (spaceBelow > 210) {
      top = rect.bottom + 10;
      left = Math.min(
        window.innerWidth - popoverWidth - 16,
        Math.max(16, rect.left + rect.width / 2 - popoverWidth / 2)
      );
    } else {
      top = Math.max(16, rect.top - 185);
      left = Math.min(window.innerWidth - popoverWidth - 16, Math.max(16, rect.left));
    }
  }

  return (
    <div className="fixed inset-0 z-50 pointer-events-auto">
      {/* Subtle dim backdrop */}
      <div className="absolute inset-0 bg-stone-950/30" onClick={onClose} />

      {/* Highlight ring around target */}
      {rect && (
        <div
          aria-hidden="true"
          style={{
            top: rect.top - 3,
            left: rect.left - 3,
            width: rect.width + 6,
            height: rect.height + 6,
          }}
          className="fixed rounded-lg ring-2 ring-stone-900 bg-white/5 pointer-events-none transition-all duration-200"
        />
      )}

      {/* Anchored Popover */}
      <div
        style={{ top, left, width: popoverWidth }}
        className="fixed bg-white rounded-lg shadow-xl border border-stone-200 p-4 z-10"
      >
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[11px] font-mono font-medium text-stone-400 tabular-nums">
            Step {stepIndex + 1} of {TOUR_STEPS.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Skip tutorial"
            className="p-1 rounded hover:bg-stone-100 text-stone-400 hover:text-stone-600"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <h3 className="text-sm font-semibold text-stone-900">{step.title}</h3>
        <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">{step.body}</p>

        <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium text-stone-500 hover:text-stone-800 px-1.5 py-1"
          >
            Skip
          </button>

          <div className="flex items-center gap-1.5">
            {stepIndex > 0 && (
              <button
                type="button"
                onClick={() => setStepIndex((i) => i - 1)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-stone-200 text-xs font-medium text-stone-700 hover:bg-stone-50"
              >
                <ArrowLeft className="w-3 h-3" />
                Back
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (isLast) {
                  onClose();
                } else {
                  setStepIndex((i) => i + 1);
                }
              }}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium"
            >
              <span>{isLast ? "Done" : "Next"}</span>
              {!isLast && <ArrowRight className="w-3 h-3" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
