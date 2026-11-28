import React, { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import {
  DIAGRAM_TEMPLATES,
  DiagramTemplate,
  TEMPLATE_CATEGORIES,
  TemplateCategory,
} from "../data/templates";

interface TemplateGalleryProps {
  open: boolean;
  onClose: () => void;
  onSelect: (template: DiagramTemplate) => void;
  activeTemplateId: string;
}

export const TemplateGallery: React.FC<TemplateGalleryProps> = ({
  open,
  onClose,
  onSelect,
  activeTemplateId,
}) => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | TemplateCategory>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DIAGRAM_TEMPLATES.filter((item) => {
      const matchesCat = category === "All" || item.category === category;
      const matchesText =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.diagramType.toLowerCase().includes(q);
      return matchesCat && matchesText;
    });
  }, [query, category]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/40 backdrop-blur-[1px] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-xl shadow-xl border border-stone-200 w-full max-w-5xl max-h-[90dvh] sm:max-h-[86vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-4 sm:px-5 py-3.5 bg-[#F7F6F3] border-b border-stone-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-stone-900">
              Starter templates ({DIAGRAM_TEMPLATES.length})
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Choose a template by report section or diagram type, then edit the Mermaid code.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close templates"
            className="p-1.5 rounded-md hover:bg-stone-200/70 text-stone-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Category Tabs */}
        <div className="px-5 py-2.5 bg-white border-b border-stone-200 flex flex-col md:flex-row md:items-center gap-2.5">
          <div className="relative flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter templates (ERD, RAG, ESP32, Gantt)..."
              className="w-full pl-8 pr-3 py-1.5 rounded-md border border-stone-200 bg-[#FAF9F7] text-xs outline-none focus:border-stone-400"
            />
          </div>

          <div className="flex items-center gap-1 flex-nowrap overflow-x-auto no-scrollbar lg:flex-wrap">
            {(["All", ...TEMPLATE_CATEGORIES] as const).map((cat) => {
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
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 bg-[#FAF9F7]">
          {filtered.map((tpl) => {
            const isCurrent = tpl.id === activeTemplateId;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => {
                  onSelect(tpl);
                  onClose();
                }}
                className={`text-left p-3.5 rounded-lg border transition flex flex-col justify-between group ${
                  isCurrent
                    ? "border-stone-900 bg-white ring-1 ring-stone-900"
                    : "border-stone-200 bg-white hover:border-stone-400"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-medium text-stone-500">
                      {tpl.category}
                    </span>
                    <span className="text-[11px] font-mono text-stone-600 bg-stone-100 px-1.5 py-0.5 rounded">
                      {tpl.diagramType}
                    </span>
                  </div>
                  <h3 className="font-semibold text-stone-900 text-sm">
                    {tpl.title}
                  </h3>
                  <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                    {tpl.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-stone-100 flex items-center justify-between text-xs font-medium text-stone-700 group-hover:text-stone-950">
                  <span>{isCurrent ? "Loaded" : "Load template"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-12 text-stone-400 text-sm">
              No templates match &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
