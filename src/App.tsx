import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import mermaid from "mermaid";
import elkLayouts from "@mermaid-js/layout-elk";
import { Header } from "./components/Header";
import { DiagramError, EditorPane } from "./components/EditorPane";
import { PreviewPane } from "./components/PreviewPane";
import { TemplateGallery } from "./components/TemplateGallery";
import { LatexModal } from "./components/LatexModal";
import { SavedDiagram, SavedDrawer } from "./components/SavedDrawer";
import { OnboardingTour } from "./components/OnboardingTour";
import { ShortcutsModal } from "./components/ShortcutsModal";
import { StarToast } from "./components/StarToast";
import {
  FlowchartIconForm,
  IconInsertMode,
  IconPickerModal,
} from "./components/IconPickerModal";
import { AiPromptModal } from "./components/AiPromptModal";
import { LegendModal } from "./components/LegendModal";
import {
  MobileBottomNav,
  MobileExportSheet,
  MobileStyleSheet,
} from "./components/MobileBottomSheets";
import { CLOUD_ICON_PACK, CloudIconEntry } from "./data/iconPack";
import { DIAGRAM_TEMPLATES, DiagramTemplate } from "./data/templates";
import { ACADEMIC_THEMES, AcademicTheme, FONT_CHOICES, FontChoice } from "./data/themes";
import {
  copyPngToClipboard,
  decodeStateFromHash,
  downloadMmd,
  downloadPng,
  downloadSvg,
  encodeStateToHash,
  prepareCleanSvg,
  sharePngImage,
} from "./utils/exportDiagram";
import { hydrateMissingIcons } from "./utils/hydrateIcons";
import {
  composeSvgWithLegend,
  DEFAULT_LEGEND,
  LegendConfig,
} from "./utils/legendSvg";

const STORAGE_SAVED_KEY = "thesissketch_saved_v1";
const STORAGE_AUTOSAVE_KEY = "thesissketch_autosave_v1";
const STORAGE_TOUR_KEY = "thesissketch_tour_done_v1";
const STORAGE_STAR_KEY = "thesissketch_star_prompted_v1";

interface AutosaveDraft {
  title?: string;
  caption?: string;
  code?: string;
  themeId?: AcademicTheme["id"];
  fontId?: FontChoice["id"];
  layoutEngine?: LayoutEngine;
  look?: DiagramLook;
  legend?: LegendConfig;
}

function loadAutosaveDraft(): AutosaveDraft | null {
  try {
    const raw = localStorage.getItem(STORAGE_AUTOSAVE_KEY);
    return raw ? (JSON.parse(raw) as AutosaveDraft) : null;
  } catch {
    return null;
  }
}

mermaid.registerIconPacks([
  {
    name: "logos",
    icons: CLOUD_ICON_PACK as never,
  },
]);
mermaid.registerLayoutLoaders(elkLayouts);

export type LayoutEngine = "dagre" | "elk";
export type DiagramLook = "classic" | "handDrawn";

const DEFAULT_TEMPLATE =
  DIAGRAM_TEMPLATES.find((t) => t.id === "three-tier-web") || DIAGRAM_TEMPLATES[0];

export function App() {
  const initialShared = useMemo(() => decodeStateFromHash(window.location.hash), []);
  const initialAutosave = useMemo(
    () => (initialShared ? null : loadAutosaveDraft()),
    [initialShared]
  );

  const [activeTemplateId, setActiveTemplateId] = useState<string>(DEFAULT_TEMPLATE.id);
  const [title, setTitle] = useState<string>(
    initialShared?.title || initialAutosave?.title || DEFAULT_TEMPLATE.title
  );
  const [caption, setCaption] = useState<string>(
    initialShared?.caption || initialAutosave?.caption || DEFAULT_TEMPLATE.defaultCaption
  );
  const [code, setCode] = useState<string>(
    initialShared?.code || initialAutosave?.code || DEFAULT_TEMPLATE.code
  );
  const [themeId, setThemeId] = useState<AcademicTheme["id"]>(
    (initialShared?.themeId as AcademicTheme["id"]) ||
      initialAutosave?.themeId ||
      "academic-blue"
  );
  const [fontId, setFontId] = useState<FontChoice["id"]>(
    (initialShared?.fontId as FontChoice["id"]) || initialAutosave?.fontId || "sans"
  );
  const [exportScale, setExportScale] = useState<2 | 3 | 4>(3);
  const [layoutEngine, setLayoutEngine] = useState<LayoutEngine>(
    initialAutosave?.layoutEngine || "dagre"
  );
  const [diagramLook, setDiagramLook] = useState<DiagramLook>(
    initialShared?.look || initialAutosave?.look || "classic"
  );
  const [legend, setLegend] = useState<LegendConfig>(
    initialShared?.legend || initialAutosave?.legend || DEFAULT_LEGEND
  );
  const [mobileTab, setMobileTab] = useState<"code" | "preview">("preview");

  const [splitPercent, setSplitPercent] = useState<number>(42);
  const [resizing, setResizing] = useState<boolean>(false);

  const [svg, setSvg] = useState<string>("");
  const [renderError, setRenderError] = useState<DiagramError | null>(null);
  const [templatesOpen, setTemplatesOpen] = useState<boolean>(false);
  const [iconsOpen, setIconsOpen] = useState<boolean>(false);
  const [aiPromptOpen, setAiPromptOpen] = useState<boolean>(false);
  const [legendOpen, setLegendOpen] = useState<boolean>(false);
  const [styleSheetOpen, setStyleSheetOpen] = useState<boolean>(false);
  const [exportSheetOpen, setExportSheetOpen] = useState<boolean>(false);
  const [latexOpen, setLatexOpen] = useState<boolean>(false);
  const [savedOpen, setSavedOpen] = useState<boolean>(false);
  const [helpOpen, setHelpOpen] = useState<boolean>(false);
  const [shareCopied, setShareCopied] = useState<boolean>(false);
  const [pngCopied, setPngCopied] = useState<boolean>(false);
  const [justSaved, setJustSaved] = useState<boolean>(false);

  const [tourOpen, setTourOpen] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_TOUR_KEY) !== "1";
    } catch {
      return false;
    }
  });

  const [starToastOpen, setStarToastOpen] = useState<boolean>(false);

  const [savedItems, setSavedItems] = useState<SavedDiagram[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_KEY);
      return raw ? (JSON.parse(raw) as SavedDiagram[]) : [];
    } catch {
      return [];
    }
  });

  const renderSeq = useRef(0);
  const mainRef = useRef<HTMLElement>(null);

  const selectedTheme = useMemo(
    () => ACADEMIC_THEMES.find((t) => t.id === themeId) || ACADEMIC_THEMES[0],
    [themeId]
  );
  const selectedFont = useMemo(
    () => FONT_CHOICES.find((f) => f.id === fontId) || FONT_CHOICES[0],
    [fontId]
  );
  const displaySvg = useMemo(
    () => composeSvgWithLegend(svg, legend, selectedFont.cssFamily),
    [svg, legend, selectedFont.cssFamily]
  );

  const persistSaved = useCallback((next: SavedDiagram[]) => {
    setSavedItems(next);
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }, []);

  const maybeShowStarToast = useCallback(() => {
    try {
      if (localStorage.getItem(STORAGE_STAR_KEY) === "1") return;
      localStorage.setItem(STORAGE_STAR_KEY, "1");
      setStarToastOpen(true);
    } catch {
      // ignore storage errors
    }
  }, []);

  const closeTour = useCallback(() => {
    setTourOpen(false);
    try {
      localStorage.setItem(STORAGE_TOUR_KEY, "1");
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const seq = ++renderSeq.current;

    const timer = setTimeout(async () => {
      const id = `thesissketch-svg-${seq}`;
      try {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "loose",
          suppressErrorRendering: true,
          htmlLabels: false,
          layout: layoutEngine,
          look: diagramLook,
          handDrawnSeed: 1,
          elk: {
            mergeEdges: false,
            nodePlacementStrategy: "NETWORK_SIMPLEX",
          },
          flowchart: { htmlLabels: false, curve: "basis" },
          theme: selectedTheme.mermaidTheme,
          themeCSS:
            ".relationshipLine { stroke-width: 1.6px !important; } .entityBox { stroke-width: 1.5px !important; }",
          themeVariables: {
            ...selectedTheme.themeVariables,
            fontFamily: selectedFont.cssFamily,
          },
        });

        const { svg: renderedSvg } = await mermaid.render(id, code);
        if (!cancelled) {
          setSvg(hydrateMissingIcons(renderedSvg, code));
          setRenderError(null);
        }
      } catch (err) {
        if (!cancelled) {
          const raw = err instanceof Error ? err.message : String(err || "Invalid Mermaid syntax");
          if (
            /Failed to fetch dynamically imported module|ChunkLoadError|Importing a module script failed|error loading dynamically imported module/i.test(
              raw
            )
          ) {
            setRenderError({
              kind: "chunk",
              title: "App updated - reload needed",
              message:
                "A newer version of ThesisSketch was deployed while this tab was open. Reload to load the latest diagram renderer.",
            });
          } else {
            const lineMatch = raw.match(/line\s+(\d+)/i);
            const lineNum = lineMatch ? Number(lineMatch[1]) : undefined;
            const cleaned = raw
              .split("\n")
              .map((l) => l.trim())
              .filter((l) => l.length > 0 && !/^mermaid version/i.test(l))
              .slice(0, 2)
              .join("\n");
            setRenderError({
              kind: "syntax",
              title: lineNum ? `Syntax error on line ${lineNum}` : "Syntax error",
              message: cleaned || "Invalid Mermaid syntax.",
              line: lineNum,
            });
          }
        }
      } finally {
        document.getElementById(`d${id}`)?.remove();
        document.querySelectorAll('svg[aria-roledescription="error"]').forEach((el) => {
          if (!el.closest(".diagram-svg-host")) {
            el.remove();
          }
        });
      }
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [code, selectedTheme, selectedFont, layoutEngine, diagramLook]);

  // Draggable split pane handlers
  useEffect(() => {
    if (!resizing) return;

    const onMove = (e: MouseEvent) => {
      if (!mainRef.current) return;
      const rect = mainRef.current.getBoundingClientRect();
      const rawPct = ((e.clientX - rect.left) / rect.width) * 100;
      setSplitPercent(Math.min(68, Math.max(24, rawPct)));
    };
    const onUp = () => setResizing(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [resizing]);

  const handleSaveLocal = useCallback(() => {
    const entry: SavedDiagram = {
      id: `${Date.now()}`,
      title: title.trim() || "Untitled diagram",
      caption,
      themeId,
      fontId,
      code,
      legend,
      updatedAt: new Date().toISOString(),
    };
    const filtered = savedItems.filter((item) => item.title !== entry.title);
    persistSaved([entry, ...filtered].slice(0, 30));
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1600);
  }, [title, caption, themeId, fontId, code, legend, savedItems, persistSaved]);

  const handleCopyPng = useCallback(async () => {
    if (!displaySvg) return;
    await copyPngToClipboard(displaySvg, title, exportScale, "white");
    setPngCopied(true);
    setTimeout(() => setPngCopied(false), 1800);
    maybeShowStarToast();
  }, [displaySvg, title, exportScale, maybeShowStarToast]);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "TEXTAREA" || target?.tagName === "INPUT";

      if (mod && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTemplatesOpen((prev) => !prev);
      } else if (mod && e.shiftKey && e.key.toLowerCase() === "c") {
        e.preventDefault();
        void handleCopyPng();
      } else if (mod && e.key.toLowerCase() === "s") {
        e.preventDefault();
        handleSaveLocal();
      } else if (!isTyping && e.key === "?") {
        e.preventDefault();
        setHelpOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleCopyPng, handleSaveLocal]);

  const handleInsertIcon = useCallback(
    (
      icon: CloudIconEntry,
      mode: IconInsertMode,
      form: FlowchartIconForm = "rounded"
    ) => {
      const slug = icon.id.replace(/[^a-z0-9]/gi, "").slice(0, 10) || "svc";
      const suffix = Math.floor(Math.random() * 90 + 10);

      if (mode === "flowchart") {
        const line =
          icon.category === "UML"
            ? `  ${slug}_${suffix}@{ icon: "logos:${icon.id}", label: "${icon.label}", pos: "b", h: 56 }`
            : `  ${slug}_${suffix}@{ icon: "logos:${icon.id}", form: "${form}", label: "${icon.label}", pos: "b", h: 48 }`;
        setCode((prev) => {
          const lower = prev.trimStart().toLowerCase();
          if (lower.startsWith("flowchart") || lower.startsWith("graph")) {
            return `${prev.trimEnd()}\n${line}`;
          }
          return `flowchart LR\n${line}`;
        });
        return;
      }

      const line = `  service ${slug}_${suffix}(logos:${icon.id})[${icon.label}]`;
      setCode((prev) => {
        if (prev.trimStart().toLowerCase().startsWith("architecture-beta")) {
          return `${prev.trimEnd()}\n${line}`;
        }
        return `architecture-beta\n${line}`;
      });
    },
    []
  );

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

  const handleShareLink = async () => {
    const hash = encodeStateToHash({
      title,
      caption,
      themeId,
      fontId,
      look: diagramLook,
      code,
      legend,
    });
    const url = `${window.location.origin}${window.location.pathname}${hash}`;
    window.history.replaceState(null, "", hash);
    await navigator.clipboard.writeText(url);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 1800);
  };

  // Debounced autosave of active workspace draft to localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(
          STORAGE_AUTOSAVE_KEY,
          JSON.stringify({
            title,
            caption,
            code,
            themeId,
            fontId,
            layoutEngine,
            look: diagramLook,
            legend,
          })
        );
      } catch {
        // ignore storage quota errors
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [title, caption, code, themeId, fontId, layoutEngine, diagramLook, legend]);

  // Recover cleanly from stale-deploy Vite preload errors
  useEffect(() => {
    const onPreloadError = (event: Event) => {
      event.preventDefault();
      setRenderError({
        kind: "chunk",
        title: "App updated - reload needed",
        message:
          "A newer version of ThesisSketch was deployed while this tab was open. Reload to load the latest version (your draft is autosaved).",
      });
    };
    window.addEventListener("vite:preloadError", onPreloadError);
    return () => window.removeEventListener("vite:preloadError", onPreloadError);
  }, []);

  return (
    <div className="h-[100dvh] w-screen flex flex-col overflow-hidden bg-[#F7F6F3]">
      <Header
        title={title}
        onTitleChange={setTitle}
        templateCount={DIAGRAM_TEMPLATES.length}
        savedCount={savedItems.length}
        onOpenTemplates={() => setTemplatesOpen(true)}
        onOpenSaved={() => setSavedOpen(true)}
        onOpenAiPrompt={() => setAiPromptOpen(true)}
        onOpenLatex={() => setLatexOpen(true)}
        onShareLink={handleShareLink}
        shareCopied={shareCopied}
        onCopyPng={() => void handleCopyPng()}
        pngCopied={pngCopied}
        onExportPngWhite={() => {
          if (displaySvg) {
            void downloadPng(displaySvg, title, exportScale, "white");
            maybeShowStarToast();
          }
        }}
        onExportPngTransparent={() => {
          if (displaySvg) {
            void downloadPng(displaySvg, title, exportScale, "transparent");
            maybeShowStarToast();
          }
        }}
        onExportSvg={() => {
          if (displaySvg) {
            downloadSvg(displaySvg, title);
            maybeShowStarToast();
          }
        }}
        onExportMmd={() => downloadMmd(code, title)}
        onPrintPdf={() => window.print()}
        onCopySvg={() => {
          if (displaySvg) {
            const { serialized } = prepareCleanSvg(displaySvg);
            void navigator.clipboard.writeText(serialized);
          }
        }}
        onCopyMarkdown={() => {
          void navigator.clipboard.writeText(`\`\`\`mermaid\n${code.trimEnd()}\n\`\`\``);
        }}
        exportScale={exportScale}
      />

      <main
        ref={mainRef}
        className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden"
      >
        <div
          style={{ width: undefined }}
          className={`no-print ${
            mobileTab === "code" ? "flex-1" : "hidden"
          } lg:block lg:h-full min-h-0 shrink-0 lg:[width:var(--split-left)] border-b lg:border-b-0 border-stone-200`}
          ref={(el) => {
            if (el) el.style.setProperty("--split-left", `${splitPercent}%`);
          }}
        >
          <EditorPane
            code={code}
            onChange={setCode}
            error={renderError}
            onResetToTemplate={handleResetToTemplate}
            onSaveLocal={handleSaveLocal}
            justSaved={justSaved}
            onOpenIcons={() => setIconsOpen(true)}
          />
        </div>

        {/* Draggable Split Divider */}
        <div
          role="separator"
          aria-orientation="vertical"
          title="Drag to resize, double-click to reset"
          onMouseDown={() => setResizing(true)}
          onDoubleClick={() => setSplitPercent(42)}
          className="no-print hidden lg:flex w-2 -mx-1 z-20 cursor-col-resize items-center justify-center group shrink-0"
        >
          <div
            className={`w-px h-full transition-colors ${
              resizing ? "bg-stone-900" : "bg-stone-200 group-hover:bg-stone-400"
            }`}
          />
        </div>

        <div
          className={`${
            mobileTab === "preview" ? "flex-1" : "hidden"
          } lg:block lg:flex-1 min-w-0 min-h-0 h-full`}
        >
          <PreviewPane
            svg={displaySvg}
            selectedTheme={selectedTheme}
            onSelectTheme={setThemeId}
            selectedFont={selectedFont}
            onSelectFont={setFontId}
            exportScale={exportScale}
            onSelectScale={setExportScale}
            layoutEngine={layoutEngine}
            onSelectLayout={setLayoutEngine}
            diagramLook={diagramLook}
            onSelectLook={setDiagramLook}
            legendEnabled={legend.enabled}
            legendCount={legend.items.length}
            onOpenLegend={() => setLegendOpen(true)}
            onOpenHelp={() => setHelpOpen(true)}
          />
        </div>
      </main>

      <TemplateGallery
        open={templatesOpen}
        onClose={() => setTemplatesOpen(false)}
        onSelect={handleSelectTemplate}
        activeTemplateId={activeTemplateId}
      />

      <IconPickerModal
        open={iconsOpen}
        currentCode={code}
        onClose={() => setIconsOpen(false)}
        onInsertIcon={handleInsertIcon}
      />

      <AiPromptModal
        open={aiPromptOpen}
        onClose={() => setAiPromptOpen(false)}
      />

      <LegendModal
        open={legendOpen}
        onClose={() => setLegendOpen(false)}
        legend={legend}
        onChange={setLegend}
        currentCode={code}
      />

      <LatexModal
        open={latexOpen}
        onClose={() => setLatexOpen(false)}
        title={title}
        caption={caption}
        onCaptionChange={setCaption}
        onCopiedSnippet={maybeShowStarToast}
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
          setFontId((item.fontId as FontChoice["id"]) || "sans");
          setCode(item.code);
          setLegend(item.legend || DEFAULT_LEGEND);
        }}
        onDelete={(id) => persistSaved(savedItems.filter((item) => item.id !== id))}
        onImportMmd={(importedTitle, importedCode) => {
          setTitle(importedTitle);
          setCaption(importedTitle);
          setCode(importedCode);
        }}
      />

      <ShortcutsModal
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        onReplayTour={() => setTourOpen(true)}
      />

      <OnboardingTour open={tourOpen} onClose={closeTour} />

      <StarToast open={starToastOpen} onDismiss={() => setStarToastOpen(false)} />

      <MobileStyleSheet
        open={styleSheetOpen}
        onClose={() => setStyleSheetOpen(false)}
        selectedTheme={selectedTheme}
        onSelectTheme={setThemeId}
        selectedFont={selectedFont}
        onSelectFont={setFontId}
        exportScale={exportScale}
        onSelectScale={setExportScale}
        layoutEngine={layoutEngine}
        onSelectLayout={setLayoutEngine}
        diagramLook={diagramLook}
        onSelectLook={setDiagramLook}
        legendEnabled={legend.enabled}
        legendCount={legend.items.length}
        onOpenLegend={() => setLegendOpen(true)}
      />

      <MobileExportSheet
        open={exportSheetOpen}
        onClose={() => setExportSheetOpen(false)}
        exportScale={exportScale}
        pngCopied={pngCopied}
        shareCopied={shareCopied}
        onShareImage={() => {
          if (displaySvg) {
            void sharePngImage(displaySvg, title, exportScale);
            maybeShowStarToast();
          }
        }}
        onCopyPng={() => void handleCopyPng()}
        onExportPngWhite={() => {
          if (displaySvg) {
            void downloadPng(displaySvg, title, exportScale, "white");
            maybeShowStarToast();
          }
        }}
        onExportPngTransparent={() => {
          if (displaySvg) {
            void downloadPng(displaySvg, title, exportScale, "transparent");
            maybeShowStarToast();
          }
        }}
        onExportSvg={() => {
          if (displaySvg) {
            downloadSvg(displaySvg, title);
            maybeShowStarToast();
          }
        }}
        onExportMmd={() => downloadMmd(code, title)}
        onPrintPdf={() => window.print()}
        onShareLink={handleShareLink}
        onOpenLatex={() => setLatexOpen(true)}
        onCopyMarkdown={() => {
          void navigator.clipboard.writeText(`\`\`\`mermaid\n${code.trimEnd()}\n\`\`\``);
        }}
      />

      <MobileBottomNav
        activeTab={mobileTab}
        onSelectTab={setMobileTab}
        onOpenTemplates={() => setTemplatesOpen(true)}
        onOpenStyle={() => setStyleSheetOpen(true)}
        onOpenExport={() => setExportSheetOpen(true)}
        legendActive={legend.enabled && legend.items.length > 0}
      />
    </div>
  );
}

export default App;
