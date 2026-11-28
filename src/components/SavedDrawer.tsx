import React, { useRef } from "react";
import { FolderOpen, PlusCircle, Trash2, Upload, X } from "lucide-react";
import type { LegendConfig } from "../utils/legendSvg";

export interface SavedDiagram {
  id: string;
  title: string;
  caption: string;
  themeId: string;
  fontId: string;
  code: string;
  legend?: LegendConfig;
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
    onImportMmd(baseName || "Imported diagram", text);
    e.target.value = "";
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/40 backdrop-blur-[1px] flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-xl border-l border-stone-200 flex flex-col">
        <div className="px-5 py-3.5 bg-[#F7F6F3] border-b border-stone-200 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-stone-900">Saved drafts</h2>
            <p className="text-xs text-stone-500">Stored locally in your browser.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved drawer"
            className="p-1.5 rounded-md hover:bg-stone-200/70 text-stone-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 border-b border-stone-200 bg-[#FAF9F7] flex gap-2">
          <button
            type="button"
            onClick={onSaveCurrent}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium transition"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            Save current
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white hover:bg-stone-100 text-stone-700 text-xs font-medium border border-stone-200 transition"
          >
            <Upload className="w-3.5 h-3.5" />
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

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {items.length === 0 ? (
            <div className="text-center py-12 text-stone-400 text-xs">
              No saved drafts yet. Click <strong>Save current</strong> to store a snapshot.
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-lg border border-stone-200 hover:border-stone-300 bg-white flex items-center justify-between gap-3 transition"
              >
                <div className="min-w-0">
                  <div className="font-medium text-sm text-stone-900 truncate">{item.title}</div>
                  <div className="text-[11px] text-stone-400 mt-0.5">
                    {new Date(item.updatedAt).toLocaleString()}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onLoad(item);
                      onClose();
                    }}
                    className="p-1.5 rounded bg-stone-100 hover:bg-stone-200 text-stone-700"
                    title="Load diagram"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    className="p-1.5 rounded hover:bg-rose-50 text-rose-600"
                    title="Delete draft"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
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
