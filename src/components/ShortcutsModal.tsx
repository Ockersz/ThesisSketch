import React from "react";
import { Play, Star, X } from "lucide-react";

interface ShortcutsModalProps {
  open: boolean;
  onClose: () => void;
  onReplayTour: () => void;
}

const SHORTCUTS = [
  { keys: "Ctrl / Cmd + K", desc: "Open starter templates" },
  { keys: "Ctrl / Cmd + Shift + C", desc: "Copy PNG to clipboard" },
  { keys: "Ctrl / Cmd + S", desc: "Save draft to browser storage" },
  { keys: "Ctrl / Cmd + Scroll", desc: "Zoom diagram canvas" },
  { keys: "Drag canvas", desc: "Pan around diagram" },
  { keys: "Double-click divider", desc: "Reset split pane width" },
  { keys: "?", desc: "Open this help window" },
];

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({
  open,
  onClose,
  onReplayTour,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/40 backdrop-blur-[1px] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl border border-stone-200 w-full max-w-md overflow-hidden">
        <div className="px-5 py-3.5 bg-[#F7F6F3] border-b border-stone-200 flex items-center justify-between">
          <h2 className="text-base font-semibold text-stone-900">Shortcuts &amp; guide</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close help"
            className="p-1.5 rounded-md hover:bg-stone-200/70 text-stone-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="divide-y divide-stone-100 border border-stone-200 rounded-lg overflow-hidden">
            {SHORTCUTS.map((item) => (
              <div
                key={item.keys}
                className="px-3.5 py-2 flex items-center justify-between text-xs bg-white"
              >
                <span className="text-stone-600">{item.desc}</span>
                <kbd className="px-2 py-0.5 rounded bg-[#F7F6F3] border border-stone-200 font-mono text-[11px] text-stone-800">
                  {item.keys}
                </kbd>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-lg bg-[#FAF9F7] border border-stone-200 flex items-center justify-between gap-3">
            <div className="text-xs text-stone-600">
              Finding ThesisSketch useful for your report? A star on GitHub helps others find it.
            </div>
            <a
              href="https://github.com/Ockersz/ThesisSketch"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white hover:bg-stone-100 border border-stone-200 text-xs font-medium text-stone-800 shrink-0"
            >
              <Star className="w-3.5 h-3.5 text-amber-500" />
              Star repo
            </a>
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => {
                onClose();
                onReplayTour();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-200 text-xs font-medium text-stone-700 hover:bg-stone-50"
            >
              <Play className="w-3 h-3" />
              Replay walkthrough
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-md bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
