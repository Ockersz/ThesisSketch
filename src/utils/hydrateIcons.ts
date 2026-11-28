import { CLOUD_ICON_PACK } from "../data/iconPack";

interface IconEntry {
  body: string;
  width?: number;
  height?: number;
}

const ICON_NODE_PATTERN =
  /\b([A-Za-z0-9_-]+)\s*@\{\s*[^}]*icon\s*:\s*["']logos:([^"']+)["']/g;

/**
 * Replaces Mermaid's fallback "?" icon SVGs inside ELK-rendered flowchart nodes
 * with the matching offline SVG graphics from CLOUD_ICON_PACK.
 */
export function hydrateMissingIcons(svgString: string, sourceCode: string): string {
  if (!svgString || !svgString.includes("icon-shape")) {
    return svgString;
  }

  const nodeIconMap = new Map<string, string>();
  let match: RegExpExecArray | null;
  ICON_NODE_PATTERN.lastIndex = 0;
  while ((match = ICON_NODE_PATTERN.exec(sourceCode)) !== null) {
    nodeIconMap.set(match[1], match[2]);
  }
  if (nodeIconMap.size === 0) {
    return svgString;
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(svgString, "image/svg+xml");
  if (doc.querySelector("parsererror")) {
    return svgString;
  }

  const icons = CLOUD_ICON_PACK.icons as Record<string, IconEntry>;
  const nodes = doc.querySelectorAll("g.icon-shape");

  for (const nodeEl of Array.from(nodes)) {
    const rawId = nodeEl.getAttribute("id") || "";
    let iconId = nodeIconMap.get(rawId);
    if (!iconId) {
      const idMatch = rawId.match(/flowchart-(.+)-\d+$/);
      if (idMatch) {
        iconId = nodeIconMap.get(idMatch[1]);
      }
    }
    if (!iconId) continue;

    const entry = icons[iconId];
    if (!entry) continue;

    const nestedSvg = nodeEl.querySelector("svg");
    if (!nestedSvg) continue;

    const w = entry.width || CLOUD_ICON_PACK.width || 256;
    const h = entry.height || CLOUD_ICON_PACK.height || 256;

    const iconDoc = parser.parseFromString(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${entry.body}</svg>`,
      "image/svg+xml"
    );
    if (iconDoc.querySelector("parsererror") || !iconDoc.documentElement) {
      continue;
    }

    nestedSvg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    if (!nestedSvg.getAttribute("width")) nestedSvg.setAttribute("width", "48");
    if (!nestedSvg.getAttribute("height")) nestedSvg.setAttribute("height", "48");

    while (nestedSvg.firstChild) {
      nestedSvg.removeChild(nestedSvg.firstChild);
    }
    for (const child of Array.from(iconDoc.documentElement.childNodes)) {
      nestedSvg.appendChild(doc.importNode(child, true));
    }
  }

  return new XMLSerializer().serializeToString(doc);
}
