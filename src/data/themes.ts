export interface AcademicTheme {
  id: "academic-blue" | "ieee-print" | "modern-slate" | "viva-slides";
  name: string;
  badge: string;
  description: string;
  swatch: string[];
  canvasBg: string;
  mermaidTheme: "base" | "neutral" | "default";
  themeVariables: Record<string, string>;
}

export const ACADEMIC_THEMES: AcademicTheme[] = [
  {
    id: "academic-blue",
    name: "Academic Blue",
    badge: "Default",
    description: "Clean navy and sky-blue palette tailored for digital dissertations and reports.",
    swatch: ["#1e3a8a", "#dbeafe", "#eff6ff"],
    canvasBg: "#ffffff",
    mermaidTheme: "base",
    themeVariables: {
      primaryColor: "#eff6ff",
      primaryTextColor: "#0f172a",
      primaryBorderColor: "#2563eb",
      lineColor: "#334155",
      secondaryColor: "#dbeafe",
      tertiaryColor: "#f8fafc",
      clusterBkg: "#f8fafc",
      clusterBorder: "#93c5fd",
      edgeLabelBackground: "#ffffff",
      actorBkg: "#eff6ff",
      actorBorder: "#2563eb",
      actorTextColor: "#0f172a",
      signalColor: "#1e293b",
      noteBkgColor: "#fef9c3",
      noteBorderColor: "#ca8a04",
    },
  },
  {
    id: "ieee-print",
    name: "IEEE Print",
    badge: "Monochrome",
    description: "High-contrast black & white styling ideal for bound theses and IEEE/Springer PDFs.",
    swatch: ["#000000", "#e5e7eb", "#ffffff"],
    canvasBg: "#ffffff",
    mermaidTheme: "base",
    themeVariables: {
      primaryColor: "#ffffff",
      primaryTextColor: "#111827",
      primaryBorderColor: "#111827",
      lineColor: "#111827",
      secondaryColor: "#f3f4f6",
      tertiaryColor: "#ffffff",
      clusterBkg: "#f9fafb",
      clusterBorder: "#374151",
      edgeLabelBackground: "#ffffff",
      actorBkg: "#ffffff",
      actorBorder: "#111827",
      actorTextColor: "#111827",
      signalColor: "#111827",
      noteBkgColor: "#f3f4f6",
      noteBorderColor: "#374151",
    },
  },
  {
    id: "modern-slate",
    name: "Modern Slate",
    badge: "Teal & Slate",
    description: "Crisp emerald-teal and slate contrast suited for technical portfolios and READMEs.",
    swatch: ["#0f172a", "#0d9488", "#f0fdfa"],
    canvasBg: "#ffffff",
    mermaidTheme: "base",
    themeVariables: {
      primaryColor: "#f0fdfa",
      primaryTextColor: "#0f172a",
      primaryBorderColor: "#0d9488",
      lineColor: "#334155",
      secondaryColor: "#e2e8f0",
      tertiaryColor: "#f8fafc",
      clusterBkg: "#f8fafc",
      clusterBorder: "#5eead4",
      edgeLabelBackground: "#ffffff",
      actorBkg: "#f0fdfa",
      actorBorder: "#0d9488",
      actorTextColor: "#0f172a",
      signalColor: "#0f172a",
      noteBkgColor: "#ecfeff",
      noteBorderColor: "#0891b2",
    },
  },
  {
    id: "viva-slides",
    name: "Viva Slides",
    badge: "Presentation",
    description: "Warm indigo & violet tones designed to stay legible on lecture-hall projectors.",
    swatch: ["#4338ca", "#ede9fe", "#faf5ff"],
    canvasBg: "#ffffff",
    mermaidTheme: "base",
    themeVariables: {
      primaryColor: "#eef2ff",
      primaryTextColor: "#1e1b4b",
      primaryBorderColor: "#4f46e5",
      lineColor: "#4338ca",
      secondaryColor: "#f5f3ff",
      tertiaryColor: "#faf5ff",
      clusterBkg: "#f8fafc",
      clusterBorder: "#a5b4fc",
      edgeLabelBackground: "#ffffff",
      actorBkg: "#eef2ff",
      actorBorder: "#4f46e5",
      actorTextColor: "#1e1b4b",
      signalColor: "#312e81",
      noteBkgColor: "#fef3c7",
      noteBorderColor: "#d97706",
    },
  },
];

export type FontChoice = {
  id: "inter" | "times" | "mono";
  label: string;
  cssFamily: string;
};

export const FONT_CHOICES: FontChoice[] = [
  { id: "inter", label: "Sans (Inter)", cssFamily: "Inter, Arial, sans-serif" },
  { id: "times", label: "Serif (Times)", cssFamily: "'Times New Roman', Georgia, serif" },
  { id: "mono", label: "Mono (Code)", cssFamily: "'JetBrains Mono', Consolas, monospace" },
];
