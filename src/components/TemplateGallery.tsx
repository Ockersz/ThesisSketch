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
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-5xl max-h-[88vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Academic &amp; Final-Year Project Templates ({DIAGRAM_TEMPLATES.length})
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Pick any ready-to-edit template organized by thesis chapter and diagram type.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close templates"
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Category Filter */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search templates (e.g., ERD, RAG, ESP32, Gantt)..."
              className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm outline-none focus:border-sky-500"
            />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {(["All", ...TEMPLATE_CATEGORIES] as const).map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                    active
                      ? "bg-slate-900 text-white"
                      : "bg-white hover:bg-slate-100 text-slate-600 border border-slate-200"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Template Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
                className={`text-left p-4 rounded-xl border transition flex flex-col justify-between group ${
                  isCurrent
                    ? "border-sky-500 bg-sky-50/50 ring-2 ring-sky-200"
                    : "border-slate-200 bg-white hover:border-sky-400 hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                      {tpl.category}
                    </span>
                    <span className="text-[11px] font-mono font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded">
                      {tpl.diagramType}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm group-hover:text-sky-700 transition">
                    {tpl.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {tpl.description}
                  </p>
                </div>

                <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-sky-600">
                  <span>{isCurrent ? "Currently Loaded" : "Use Template"}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-12 text-slate-400 text-sm">
              No templates match &ldquo;{query}&rdquo;. Try another keyword.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
