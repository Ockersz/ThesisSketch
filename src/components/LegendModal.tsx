import React from "react";
import { Plus, ScanSearch, Trash2, X } from "lucide-react";
import {
  detectLegendFromCode,
  LegendConfig,
  LegendItem,
  LegendItemKind,
} from "../utils/legendSvg";

interface LegendModalProps {
  open: boolean;
  onClose: () => void;
  legend: LegendConfig;
  onChange: (next: LegendConfig) => void;
  currentCode: string;
}

const KIND_OPTIONS: { value: LegendItemKind; label: string; defaultColor: string; defaultLabel: string }[] = [
  { value: "solid-line", label: "Solid line", defaultColor: "#334155", defaultLabel: "Synchronous request" },
  { value: "dashed-line", label: "Dashed line", defaultColor: "#475569", defaultLabel: "Async / optional flow" },
  { value: "dotted-line", label: "Dotted line", defaultColor: "#0f766e", defaultLabel: "Replication / event" },
  { value: "thick-line", label: "Thick line", defaultColor: "#1e3a5f", defaultLabel: "Primary data path" },
  { value: "color-box", label: "Color box", defaultColor: "#3b82f6", defaultLabel: "Private subnet / tier" },
  { value: "dashed-box", label: "Dashed box", defaultColor: "#64748b", defaultLabel: "External / security boundary" },
];

const LegendSymbolPreview: React.FC<{ kind: LegendItemKind; color: string }> = ({
  kind,
  color,
}) => {
  if (
    kind === "solid-line" ||
    kind === "dashed-line" ||
    kind === "dotted-line" ||
    kind === "thick-line"
  ) {
    const dash =
      kind === "dashed-line" ? "5 3.5" : kind === "dotted-line" ? "1.5 3.5" : undefined;
    return (
      <svg viewBox="0 0 32 16" className="w-8 h-4 shrink-0">
        <line
          x1="2"
          y1="8"
          x2="24"
          y2="8"
          stroke={color}
          strokeWidth={kind === "thick-line" ? 3.2 : 2}
          strokeDasharray={dash}
          strokeLinecap="round"
        />
        <polygon points="23,4.5 29,8 23,11.5" fill={color} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 16" className="w-8 h-4 shrink-0">
      <rect
        x="4"
        y="2"
        width="22"
        height="12"
        rx="2.5"
        fill={color}
        fillOpacity={kind === "dashed-box" ? 0.12 : 0.24}
        stroke={color}
        strokeWidth="1.6"
        strokeDasharray={kind === "dashed-box" ? "4 2" : undefined}
      />
    </svg>
  );
};

export const LegendModal: React.FC<LegendModalProps> = ({
  open,
  onClose,
  legend,
  onChange,
  currentCode,
}) => {
  if (!open) return null;

  const addItem = (kind: LegendItemKind) => {
    const preset = KIND_OPTIONS.find((k) => k.value === kind) || KIND_OPTIONS[0];
    const nextItem: LegendItem = {
      id: `leg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      kind,
      color: preset.defaultColor,
      label: preset.defaultLabel,
    };
    onChange({
      ...legend,
      enabled: true,
      items: [...legend.items, nextItem],
    });
  };

  const updateItem = (id: string, patch: Partial<LegendItem>) => {
    onChange({
      ...legend,
      items: legend.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    });
  };

  const removeItem = (id: string) => {
    onChange({
      ...legend,
      items: legend.items.filter((item) => item.id !== id),
    });
  };

  const handleAutoDetect = () => {
    const detected = detectLegendFromCode(currentCode);
    onChange({
      ...legend,
      enabled: detected.length > 0 ? true : legend.enabled,
      items: detected,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/40 backdrop-blur-[1px] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-xl shadow-xl border border-stone-200 w-full max-w-2xl max-h-[90dvh] sm:max-h-[86vh] flex flex-col overflow-hidden">
        <div className="px-5 py-3.5 bg-[#F7F6F3] border-b border-stone-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-stone-900">Diagram legend</h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Define what solid lines, dotted lines, and colors mean. Baked directly into SVG and PNG exports.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legend modal"
            className="p-1.5 rounded-md hover:bg-stone-200/70 text-stone-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 overflow-y-auto flex-1 bg-[#FAF9F7]">
          {/* Visibility + Title + Auto-detect */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-lg border border-stone-200">
            <div className="flex items-center gap-4 flex-wrap">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-stone-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={legend.enabled}
                  onChange={(e) => onChange({ ...legend, enabled: e.target.checked })}
                  className="rounded border-stone-300 text-stone-900 focus:ring-0"
                />
                <span>Show legend on diagram</span>
              </label>

              <div className="flex items-center gap-1.5">
                <span className="text-xs text-stone-500">Title:</span>
                <input
                  type="text"
                  value={legend.title}
                  onChange={(e) => onChange({ ...legend, title: e.target.value })}
                  placeholder="Legend"
                  className="px-2.5 py-1 rounded border border-stone-200 bg-[#FAF9F7] text-xs text-stone-800 w-32 outline-none focus:border-stone-400"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleAutoDetect}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#F7F6F3] hover:bg-stone-200/70 border border-stone-200 text-xs font-medium text-stone-700 transition"
            >
              <ScanSearch className="w-3.5 h-3.5 text-stone-600" />
              <span>Auto-detect from diagram</span>
            </button>
          </div>

          {/* Quick Add Symbol Bar */}
          <div>
            <div className="text-[11px] font-medium text-stone-500 mb-1.5">Add legend entry:</div>
            <div className="flex flex-wrap gap-1.5">
              {KIND_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => addItem(opt.value)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-stone-100 border border-stone-200 text-xs font-medium text-stone-700 transition"
                >
                  <Plus className="w-3 h-3 text-stone-400" />
                  <LegendSymbolPreview kind={opt.value} color={opt.defaultColor} />
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Legend Items List */}
          <div className="space-y-2">
            {legend.items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center gap-2 bg-white p-2.5 sm:p-2 rounded-lg border border-stone-200"
              >
                <div className="flex items-center gap-2">
                  <LegendSymbolPreview kind={item.kind} color={item.color} />

                  <select
                    aria-label="Legend symbol type"
                    value={item.kind}
                    onChange={(e) => updateItem(item.id, { kind: e.target.value as LegendItemKind })}
                    className="flex-1 sm:flex-initial px-2 py-1.5 sm:py-1 rounded border border-stone-200 bg-[#FAF9F7] text-xs text-stone-700 outline-none"
                  >
                    {KIND_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <input
                    type="color"
                    aria-label="Legend symbol color"
                    value={item.color}
                    onChange={(e) => updateItem(item.id, { color: e.target.value })}
                    className="w-8 h-8 sm:w-7 sm:h-7 p-0.5 rounded border border-stone-200 bg-white cursor-pointer shrink-0"
                  />

                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove legend item"
                    className="sm:hidden p-1.5 rounded hover:bg-rose-50 text-stone-400 hover:text-rose-600 transition ml-auto"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <input
                  type="text"
                  value={item.label}
                  onChange={(e) => updateItem(item.id, { label: e.target.value })}
                  placeholder="Describe what this line or color means..."
                  className="w-full sm:flex-1 min-w-0 px-2.5 py-1.5 sm:py-1 rounded border border-stone-200 bg-[#FAF9F7] text-xs text-stone-800 outline-none focus:border-stone-400"
                />

                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label="Remove legend item"
                  className="hidden sm:inline-flex p-1.5 rounded hover:bg-rose-50 text-stone-400 hover:text-rose-600 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {legend.items.length === 0 && (
              <div className="text-center py-8 bg-white rounded-lg border border-dashed border-stone-300 text-xs text-stone-500">
                No legend items yet. Click a symbol above or use{" "}
                <span className="font-medium text-stone-700">Auto-detect from diagram</span>.
              </div>
            )}
          </div>
        </div>

        <div className="px-5 py-3 bg-white border-t border-stone-200 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onChange({ ...legend, enabled: false, items: [] })}
            className="text-xs font-medium text-stone-500 hover:text-stone-800"
          >
            Clear all
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-md bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
