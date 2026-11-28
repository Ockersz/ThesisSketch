import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import mermaid from "mermaid";
import { Header } from "./components/Header";
import { EditorPane } from "./components/EditorPane";
import { PreviewPane } from "./components/PreviewPane";
import { TemplateGallery } from "./components/TemplateGallery";
import { LatexModal } from "./components/LatexModal";
import { SavedDiagram, SavedDrawer } from "./components/SavedDrawer";
import { DIAGRAM_TEMPLATES, DiagramTemplate } from "./data/templates";
import { ACADEMIC_THEMES, AcademicTheme, FONT_CHOICES, FontChoice } from "./data/themes";
import {
  decodeStateFromHash,
  downloadMmd,
  downloadPng,
  downloadSvg,
  encodeStateToHash,
} from "./utils/exportDiagram";

const STORAGE_SAVED_KEY = "thesissketch_saved_v1";
const DEFAULT_TEMPLATE =
  DIAGRAM_TEMPLATES.find((t) => t.id === "three-tier-web") || DIAGRAM_TEMPLATES[0];

export function App() {
  const initialShared = useMemo(() => decodeStateFromHash(window.location.hash), []);

  const [activeTemplateId, setActiveTemplateId] = useState<string>(DEFAULT_TEMPLATE.id);
  const [title, setTitle] = useState<string>(
    initialShared?.title || DEFAULT_TEMPLATE.title
  );
  const [caption, setCaption] = useState<string>(
    initialShared?.caption || DEFAULT_TEMPLATE.defaultCaption
  );
  const [code, setCode] = useState<string>(initialShared?.code || DEFAULT_TEMPLATE.code);
  const [themeId, setThemeId] = useState<AcademicTheme["id"]>(
    (initialShared?.themeId as AcademicTheme["id"]) || "academic-blue"
  );
  const [fontId, setFontId] = useState<FontChoice["id"]>(
    (initialShared?.fontId as FontChoice["id"]) || "inter"
  );
  const [exportScale, setExportScale] = useState<2 | 3 | 4>(3);

  const [svg, setSvg] = useState<string>("");
  const [renderError, setRenderError] = useState<string | null>(null);
  const [templatesOpen, setTemplatesOpen] = useState<boolean>(false);
  const [latexOpen, setLatexOpen] = useState<boolean>(false);
  const [savedOpen, setSavedOpen] = useState<boolean>(false);
  const [shareCopied, setShareCopied] = useState<boolean>(false);
  const [justSaved, setJustSaved] = useState<boolean>(false);

  const [savedItems, setSavedItems] = useState<SavedDiagram[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_KEY);
      return raw ? (JSON.parse(raw) as SavedDiagram[]) : [];
    } catch {
      return [];
    }
  });

  const renderSeq = useRef(0);

  const selectedTheme = useMemo(
    () => ACADEMIC_THEMES.find((t) => t.id === themeId) || ACADEMIC_THEMES[0],
    [themeId]
  );
  const selectedFont = useMemo(
    () => FONT_CHOICES.find((f) => f.id === fontId) || FONT_CHOICES[0],
    [fontId]
  );

  const persistSaved = useCallback((next: SavedDiagram[]) => {
    setSavedItems(next);
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const seq = ++renderSeq.current;

    const timer = setTimeout(async () => {
      try {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "loose",
          htmlLabels: false,
          flowchart: { htmlLabels: false, curve: "basis" },
          theme: selectedTheme.mermaidTheme,
          themeVariables: {
            ...selectedTheme.themeVariables,
            fontFamily: selectedFont.cssFamily,
          },
        });

        const id = `thesissketch-svg-${seq}`;
        const { svg: renderedSvg } = await mermaid.render(id, code);
        if (!cancelled) {
          setSvg(renderedSvg);
          setRenderError(null);
        }
      } catch (err) {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : "Invalid Mermaid syntax";
          setRenderError(message.split("\n")[0]);
        }
      }
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [code, selectedTheme, selectedFont]);

  const handleSelectTemplate = (tpl: DiagramTemplate) => {
    setActiveTemplateId(tpl.id);
    setTitle(tpl.title);
    setCaption(tpl.defaultCaption);
    setCode(tpl.code);
  };

  const handleResetToTemplate = () => {
    const current =
      DIAGRAM_TEMPLATES.find((t) => t.id === activeTemplateId) || DEFAULT_TEMPLATE;
    setTitle(current.title);
    setCaption(current.defaultCaption);
    setCode(current.code);
  };

  const handleSaveLocal = () => {
    const entry: SavedDiagram = {
      id: `${Date.now()}`,
      title: title.trim() || "Untitled Thesis Diagram",
      caption,
      themeId,
      fontId,
      code,
      updatedAt: new Date().toISOString(),
    };
    const filtered = savedItems.filter((item) => item.title !== entry.title);
    persistSaved([entry, ...filtered].slice(0, 30));
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1600);
  };

  const handleShareLink = async () => {
    const hash = encodeStateToHash({ title, caption, themeId, fontId, code });
    const url = `${window.location.origin}${window.location.pathname}${hash}`;
    window.history.replaceState(null, "", hash);
    await navigator.clipboard.writeText(url);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 1800);
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-slate-50">
      <Header
        title={title}
        onTitleChange={setTitle}
        templateCount={DIAGRAM_TEMPLATES.length}
        savedCount={savedItems.length}
        onOpenTemplates={() => setTemplatesOpen(true)}
        onOpenSaved={() => setSavedOpen(true)}
        onOpenLatex={() => setLatexOpen(true)}
        onShareLink={handleShareLink}
        shareCopied={shareCopied}
        onExportPngWhite={() => {
          if (svg) void downloadPng(svg, title, exportScale, "white");
        }}
        onExportPngTransparent={() => {
          if (svg) void downloadPng(svg, title, exportScale, "transparent");
        }}
        onExportSvg={() => {
          if (svg) downloadSvg(svg, title);
        }}
        onExportMmd={() => downloadMmd(code, title)}
        exportScale={exportScale}
      />

      <main className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 h-64 lg:h-full min-h-0">
          <EditorPane
            code={code}
            onChange={setCode}
            error={renderError}
            onResetToTemplate={handleResetToTemplate}
            onSaveLocal={handleSaveLocal}
            justSaved={justSaved}
          />
        </div>
        <div className="lg:col-span-7 flex-1 lg:h-full min-h-0">
          <PreviewPane
            svg={svg}
            selectedTheme={selectedTheme}
            onSelectTheme={setThemeId}
            selectedFont={selectedFont}
            onSelectFont={setFontId}
            exportScale={exportScale}
            onSelectScale={setExportScale}
          />
        </div>
      </main>

      <TemplateGallery
        open={templatesOpen}
        onClose={() => setTemplatesOpen(false)}
        onSelect={handleSelectTemplate}
        activeTemplateId={activeTemplateId}
      />

      <LatexModal
        open={latexOpen}
        onClose={() => setLatexOpen(false)}
        title={title}
        caption={caption}
        onCaptionChange={setCaption}
      />

      <SavedDrawer
        open={savedOpen}
        onClose={() => setSavedOpen(false)}
        items={savedItems}
        onSaveCurrent={handleSaveLocal}
        onLoad={(item) => {
          setTitle(item.title);
          setCaption(item.caption);
          setThemeId((item.themeId as AcademicTheme["id"]) || "academic-blue");
          setFontId((item.fontId as FontChoice["id"]) || "inter");
          setCode(item.code);
        }}
        onDelete={(id) => persistSaved(savedItems.filter((item) => item.id !== id))}
        onImportMmd={(importedTitle, importedCode) => {
          setTitle(importedTitle);
          setCaption(importedTitle);
          setCode(importedCode);
        }}
      />
    </div>
  );
}

export default App;
