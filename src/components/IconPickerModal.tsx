import React, { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { CloudIconEntry, ICON_CATALOG, ICON_CATEGORIES, IconCategory } from "../data/iconPack";

interface IconPickerModalProps {
  open: boolean;
  onClose: () => void;
  onInsertIcon: (icon: CloudIconEntry) => void;
}

export const IconPickerModal: React.FC<IconPickerModalProps> = ({
  open,
  onClose,
  onInsertIcon,
}) => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | IconCategory>("All");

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

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/40 backdrop-blur-[1px] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl border border-stone-200 w-full max-w-3xl max-h-[82vh] flex flex-col overflow-hidden">
        <div className="px-5 py-3.5 bg-[#F7F6F3] border-b border-stone-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-stone-900">
              Cloud &amp; SaaS icons ({ICON_CATALOG.length})
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Click any icon to insert a <code className="font-mono">service</code> node for{" "}
              <code className="font-mono">architecture-beta</code> diagrams.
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

        <div className="px-5 py-2.5 bg-white border-b border-stone-200 flex flex-col md:flex-row md:items-center gap-2.5">
          <div className="relative flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search (s3, rds, gcp, jira, openai)..."
              className="w-full pl-8 pr-3 py-1.5 rounded-md border border-stone-200 bg-[#FAF9F7] text-xs outline-none focus:border-stone-400"
            />
          </div>

          <div className="flex items-center gap-1 flex-wrap">
            {(["All", ...ICON_CATEGORIES] as const).map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
                    active
                      ? "bg-stone-900 text-white"
                      : "bg-[#F7F6F3] hover:bg-stone-200/70 text-stone-700 border border-stone-200"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-4 overflow-y-auto grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5 bg-[#FAF9F7]">
          {filtered.map((icon) => (
            <button
              key={icon.id}
              type="button"
              onClick={() => {
                onInsertIcon(icon);
                onClose();
              }}
              className="p-3 rounded-lg border border-stone-200 bg-white hover:border-stone-400 flex flex-col items-center text-center gap-2 transition"
            >
              <svg
                viewBox={`0 0 ${icon.width} ${icon.height}`}
                className="w-8 h-8 shrink-0"
                dangerouslySetInnerHTML={{ __html: icon.body }}
              />
              <div className="min-w-0 w-full">
                <div className="text-xs font-medium text-stone-900 truncate">{icon.label}</div>
                <div className="text-[10px] font-mono text-stone-400 truncate">
                  logos:{icon.id}
                </div>
              </div>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-10 text-stone-400 text-xs">
              No icons match &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
