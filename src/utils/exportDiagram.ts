export function sanitizeFilename(name: string): string {
  const cleaned = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || "thesis-diagram";
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function parseSvgDimensions(svgElement: SVGSVGElement): { width: number; height: number } {
  const viewBox = svgElement.getAttribute("viewBox");
  if (viewBox) {
    const parts = viewBox.trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
      return { width: parts[2], height: parts[3] };
    }
  }
  const attrW = parseFloat(svgElement.getAttribute("width") || "0");
  const attrH = parseFloat(svgElement.getAttribute("height") || "0");
  if (attrW > 0 && attrH > 0) {
    return { width: attrW, height: attrH };
  }
  return { width: 1000, height: 650 };
}

export function prepareCleanSvg(svgString: string): {
  serialized: string;
  width: number;
  height: number;
} {
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgString, "image/svg+xml");
  const svgEl = doc.querySelector("svg");
  if (!svgEl) {
    throw new Error("Rendered output does not contain a valid SVG element.");
  }

  const { width, height } = parseSvgDimensions(svgEl);
  svgEl.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  svgEl.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
  svgEl.setAttribute("width", String(Math.ceil(width)));
  svgEl.setAttribute("height", String(Math.ceil(height)));
  if (!svgEl.getAttribute("viewBox")) {
    svgEl.setAttribute("viewBox", `0 0 ${width} ${height}`);
  }
  svgEl.style.maxWidth = "none";

  const serialized = new XMLSerializer().serializeToString(svgEl);
  return { serialized, width: Math.ceil(width), height: Math.ceil(height) };
}

export function downloadSvg(svgString: string, title: string): void {
  const { serialized } = prepareCleanSvg(svgString);
  const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
  triggerDownload(blob, `${sanitizeFilename(title)}.svg`);
}

export function downloadMmd(code: string, title: string): void {
  const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
  triggerDownload(blob, `${sanitizeFilename(title)}.mmd`);
}

async function renderSvgToPngBlob(
  svgString: string,
  scale: 2 | 3 | 4 = 3,
  background: "white" | "transparent" = "white"
): Promise<Blob> {
  const { serialized, width, height } = prepareCleanSvg(svgString);
  const padding = 24;
  const canvasW = (width + padding * 2) * scale;
  const canvasH = (height + padding * 2) * scale;
  const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(serialized)}`;

  return new Promise<Blob>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = canvasW;
        canvas.height = canvasH;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Could not acquire 2D canvas context."));
          return;
        }
        if (background === "white") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvasW, canvasH);
        }
        ctx.scale(scale, scale);
        ctx.drawImage(img, padding, padding, width, height);

        canvas.toBlob((blob) => {
          if (!blob) {
            reject(new Error("Canvas PNG encoding failed."));
            return;
          }
          resolve(blob);
        }, "image/png");
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => reject(new Error("Failed to rasterize SVG into PNG."));
    img.src = dataUrl;
  });
}

export async function downloadPng(
  svgString: string,
  title: string,
  scale: 2 | 3 | 4 = 3,
  background: "white" | "transparent" = "white"
): Promise<void> {
  const blob = await renderSvgToPngBlob(svgString, scale, background);
  triggerDownload(blob, `${sanitizeFilename(title)}.png`);
}

export async function copyPngToClipboard(
  svgString: string,
  title: string,
  scale: 2 | 3 | 4 = 3,
  background: "white" | "transparent" = "white"
): Promise<"copied" | "downloaded"> {
  const blob = await renderSvgToPngBlob(svgString, scale, background);
  if (
    typeof navigator !== "undefined" &&
    navigator.clipboard &&
    typeof ClipboardItem !== "undefined"
  ) {
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      return "copied";
    } catch {
      // Fallback to download when clipboard permission is unavailable
    }
  }
  triggerDownload(blob, `${sanitizeFilename(title)}.png`);
  return "downloaded";
}

export async function sharePngImage(
  svgString: string,
  title: string,
  scale: 2 | 3 | 4 = 3
): Promise<"shared" | "downloaded"> {
  const blob = await renderSvgToPngBlob(svgString, scale, "white");
  const filename = `${sanitizeFilename(title)}.png`;
  const file = new File([blob], filename, { type: "image/png" });
  if (
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function" &&
    navigator.canShare?.({ files: [file] })
  ) {
    try {
      await navigator.share({ files: [file], title: title || "ThesisSketch diagram" });
      return "shared";
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return "shared";
      }
    }
  }
  triggerDownload(blob, filename);
  return "downloaded";
}

export function getMermaidDocsUrl(code: string): string {
  const firstLine = code.trim().split(/\s+/)[0]?.toLowerCase() || "";
  if (firstLine.startsWith("architecture-beta")) {
    return "https://mermaid.js.org/syntax/architecture.html";
  }
  if (firstLine.startsWith("erdiagram")) {
    return "https://mermaid.js.org/syntax/entityRelationshipDiagram.html";
  }
  if (firstLine.startsWith("sequencediagram")) {
    return "https://mermaid.js.org/syntax/sequenceDiagram.html";
  }
  if (firstLine.startsWith("classdiagram")) {
    return "https://mermaid.js.org/syntax/classDiagram.html";
  }
  if (firstLine.startsWith("statediagram")) {
    return "https://mermaid.js.org/syntax/stateDiagram.html";
  }
  if (firstLine.startsWith("gantt")) {
    return "https://mermaid.js.org/syntax/gantt.html";
  }
  return "https://mermaid.js.org/syntax/flowchart.html";
}

export function buildLatexSnippet(
  title: string,
  caption: string,
  widthRatio = "0.88"
): string {
  const slug = sanitizeFilename(title);
  const safeCaption = caption.trim() || title.trim();
  return `\\begin{figure}[htbp]
  \\centering
  \\includegraphics[width=${widthRatio}\\textwidth]{figures/${slug}.png}
  \\caption{${safeCaption}}
  \\label{fig:${slug}}
\\end{figure}`;
}

import type { LegendConfig } from "./legendSvg";

export interface ShareableDiagramState {
  title: string;
  caption: string;
  themeId: string;
  fontId: string;
  look?: "classic" | "handDrawn";
  code: string;
  legend?: LegendConfig;
}

export function encodeStateToHash(state: ShareableDiagramState): string {
  const json = JSON.stringify(state);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 = btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return `#s=${base64}`;
}

export function decodeStateFromHash(hash: string): ShareableDiagramState | null {
  if (!hash || !hash.startsWith("#s=")) return null;
  try {
    const raw = hash.slice(3).replace(/-/g, "+").replace(/_/g, "/");
    const padded = raw + "=".repeat((4 - (raw.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Partial<ShareableDiagramState>;
    if (typeof parsed.code === "string" && parsed.code.trim().length > 0) {
      return {
        title: parsed.title || "Shared Thesis Diagram",
        caption: parsed.caption || "",
        themeId: parsed.themeId || "academic-blue",
        fontId: parsed.fontId || "sans",
        look: parsed.look === "handDrawn" ? "handDrawn" : "classic",
        code: parsed.code,
        legend: parsed.legend,
      };
    }
    return null;
  } catch {
    return null;
  }
}
