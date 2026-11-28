import React, { useEffect, useMemo, useState } from "react";
import { Check, Copy, Search, X } from "lucide-react";
import { CloudIconEntry, ICON_CATALOG, ICON_CATEGORIES, IconCategory } from "../data/iconPack";

export type IconInsertMode = "flowchart" | "architecture";
export type FlowchartIconForm = "rounded" | "square" | "circle";

interface IconPickerModalProps {
  open: boolean;
  currentCode: string;
  onClose: () => void;
  onInsertIcon: (
    icon: CloudIconEntry,
    mode: IconInsertMode,
    form?: FlowchartIconForm
  ) => void;
}

export const IconPickerModal: React.FC<IconPickerModalProps> = ({
  open,
  currentCode,
  onClose,
  onInsertIcon,
}) => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | IconCategory>("All");
  const [mode, setMode] = useState<IconInsertMode>("flowchart");
  const [form, setForm] = useState<FlowchartIconForm>("rounded");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const trimmed = currentCode.trimStart().toLowerCase();
    setMode(trimmed.startsWith("architecture-beta") ? "architecture" : "flowchart");
  }, [open, currentCode]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: ICON_CATALOG.length };
    for (const cat of ICON_CATEGORIES) {
      counts[cat] = ICON_CATALOG.filter((i) => i.category === cat).length;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ICON_CATALOG.filter((item) => {
      const matchesCat = category === "All" || item.category === category;
      const matchesText =
        !q ||
        item.label.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesText;
    });
  }, [query, category]);

  if (!open) return null;

  const handleCopyId = async (e: React.MouseEvent, iconId: string) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(`logos:${iconId}`);
    setCopiedId(iconId);
    setTimeout(() => {
      setCopiedId((prev) => (prev === iconId ? null : prev));
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/40 backdrop-blur-[1px] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-xl shadow-xl border border-stone-200 w-full max-w-4xl max-h-[90dvh] sm:max-h-[85vh] flex flex-col overflow-hidden">
        <div className="px-5 py-3.5 bg-[#F7F6F3] border-b border-stone-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-stone-900">
              Cloud, DevOps &amp; SaaS icons ({ICON_CATALOG.length})
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Click any icon to insert it into your diagram, or copy its <code className="font-mono">logos:*</code> ID.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close icon picker"
            className="p-1.5 rounded-md hover:bg-stone-200/70 text-stone-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode + Shape + Search Controls */}
        <div className="px-5 py-2.5 bg-white border-b border-stone-200 space-y-2.5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
            <div className="relative flex-1 max-w-xs">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search (s3, alb, gcp, terraform, openai)..."
                className="w-full pl-8 pr-3 py-1.5 rounded-md border border-stone-200 bg-[#FAF9F7] text-xs outline-none focus:border-stone-400"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="inline-flex items-center rounded-md border border-stone-200 bg-[#F7F6F3] p-0.5">
                <button
                  type="button"
                  onClick={() => setMode("flowchart")}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition ${
                    mode === "flowchart"
                      ? "bg-stone-900 text-white"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  Flowchart node
                </button>
                <button
                  type="button"
                  onClick={() => setMode("architecture")}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition ${
                    mode === "architecture"
                      ? "bg-stone-900 text-white"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  Architecture service
                </button>
              </div>

              {mode === "flowchart" && (
                <div className="inline-flex items-center rounded-md border border-stone-200 bg-[#F7F6F3] p-0.5">
                  {(["rounded", "square", "circle"] as const).map((shape) => (
                    <button
                      key={shape}
                      type="button"
                      onClick={() => setForm(shape)}
                      className={`px-2 py-1 rounded text-[11px] font-medium capitalize transition ${
                        form === shape
                          ? "bg-white text-stone-900 shadow-sm"
                          : "text-stone-500 hover:text-stone-800"
                      }`}
                    >
                      {shape}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 flex-nowrap overflow-x-auto no-scrollbar lg:flex-wrap">
            {(["All", ...ICON_CATEGORIES] as const).map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium shrink-0 transition ${
                    active
                      ? "bg-stone-900 text-white"
                      : "bg-[#F7F6F3] hover:bg-stone-200/70 text-stone-700 border border-stone-200"
                  }`}
                >
                  {cat} <span className="opacity-65">({categoryCounts[cat]})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Icon Grid */}
        <div className="p-4 overflow-y-auto grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5 bg-[#FAF9F7] flex-1">
          {filtered.map((icon) => {
            const isCopied = copiedId === icon.id;
            return (
              <div
                key={icon.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  onInsertIcon(icon, mode, form);
                  onClose();
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onInsertIcon(icon, mode, form);
                    onClose();
                  }
                }}
                className="group relative p-3 rounded-lg border border-stone-200 bg-white hover:border-stone-400 flex flex-col items-center text-center gap-2 transition cursor-pointer"
              >
                <button
                  type="button"
                  onClick={(e) => void handleCopyId(e, icon.id)}
                  title={`Copy logos:${icon.id}`}
                  aria-label={`Copy logos:${icon.id}`}
                  className="absolute top-1.5 right-1.5 p-1 rounded bg-[#F7F6F3] hover:bg-stone-200 text-stone-500 hover:text-stone-900 opacity-80 group-hover:opacity-100 transition"
                >
                  {isCopied ? (
                    <Check className="w-3 h-3 text-emerald-600" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </button>

                <svg
                  viewBox={`0 0 ${icon.width} ${icon.height}`}
                  className="w-8 h-8 shrink-0 mt-1"
                  dangerouslySetInnerHTML={{ __html: icon.body }}
                />
                <div className="min-w-0 w-full">
                  <div className="text-xs font-medium text-stone-900 truncate">{icon.label}</div>
                  <div className="text-[10px] font-mono text-stone-400 truncate">
                    logos:{icon.id}
                  </div>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-10 text-stone-400 text-xs">
              No icons match &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>

        {/* Live Syntax Preview Footer */}
        <div className="px-5 py-2.5 bg-[#F7F6F3] border-t border-stone-200 flex items-center justify-between gap-3 text-[11px] text-stone-600">
          <div className="font-mono truncate">
            {mode === "flowchart"
              ? `node@{ icon: "logos:<id>", form: "${form}", label: "Label", pos: "b", h: 48 }`
              : `service id(logos:<id>)[Label]`}
          </div>
          <span className="text-stone-400 shrink-0">
            Showing {filtered.length} of {ICON_CATALOG.length}
          </span>
        </div>
      </div>
    </div>
  );
};
