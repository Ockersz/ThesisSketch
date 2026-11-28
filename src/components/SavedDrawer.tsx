import React, { useRef } from "react";
import { FolderOpen, PlusCircle, Trash2, Upload, X } from "lucide-react";

export interface SavedDiagram {
  id: string;
  title: string;
  caption: string;
  themeId: string;
  fontId: string;
  code: string;
  updatedAt: string;
}

interface SavedDrawerProps {
  open: boolean;
  onClose: () => void;
  items: SavedDiagram[];
  onSaveCurrent: () => void;
  onLoad: (item: SavedDiagram) => void;
  onDelete: (id: string) => void;
  onImportMmd: (title: string, code: string) => void;
}

export const SavedDrawer: React.FC<SavedDrawerProps> = ({
  open,
  onClose,
  items,
  onSaveCurrent,
  onLoad,
  onDelete,
  onImportMmd,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const baseName = file.name.replace(/\.(mmd|txt|md)$/i, "");
    onImportMmd(baseName || "Imported Diagram", text);
    e.target.value = "";
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl border-l border-slate-200 flex flex-col">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">Saved Diagrams</h2>
            <p className="text-xs text-slate-500">Stored locally in your browser (zero signup).</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved drawer"
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 border-b border-slate-200 bg-slate-50 flex gap-2">
          <button
            type="button"
            onClick={onSaveCurrent}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition"
          >
            <PlusCircle className="w-4 h-4" />
            Save Current Diagram
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-300 transition"
          >
            <Upload className="w-4 h-4" />
            Import .mmd
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".mmd,.txt"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {items.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-sm">
              No saved diagrams yet. Click <strong>Save Current Diagram</strong> above to store a snapshot.
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl border border-slate-200 hover:border-sky-300 bg-white flex items-center justify-between gap-3 transition"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-sm text-slate-900 truncate">{item.title}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Updated {new Date(item.updatedAt).toLocaleString()}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onLoad(item);
                      onClose();
                    }}
                    className="p-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700"
                    title="Load diagram"
                  >
                    <FolderOpen className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-500"
                    title="Delete diagram"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
