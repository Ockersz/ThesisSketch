export type LegendItemKind =
  | "solid-line"
  | "dashed-line"
  | "dotted-line"
  | "thick-line"
  | "color-box"
  | "dashed-box";

export interface LegendItem {
  id: string;
  kind: LegendItemKind;
  color: string;
  label: string;
}

export interface LegendConfig {
  enabled: boolean;
  title: string;
  items: LegendItem[];
}

export const DEFAULT_LEGEND: LegendConfig = {
  enabled: false,
  title: "Legend",
  items: [],
};

const SVG_NS = "http://www.w3.org/2000/svg";

function uid(): string {
  return `leg_${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Scans Mermaid diagram code for styled subgraphs and edge line styles
 * to pre-populate sensible legend entries.
 */
export function detectLegendFromCode(code: string): LegendItem[] {
  const items: LegendItem[] = [];
  const seenLabels = new Set<string>();

  const pushItem = (kind: LegendItemKind, color: string, label: string) => {
    const clean = label.trim();
    if (!clean || seenLabels.has(clean.toLowerCase())) return;
    seenLabels.add(clean.toLowerCase());
    items.push({ id: uid(), kind, color, label: clean });
  };

  // Edge line styles
  if (/-->/.test(code) || /:R\s*-->|:L\s*-->|:T\s*-->|:B\s*-->/.test(code)) {
    pushItem("solid-line", "#334155", "Synchronous flow / request");
  }
  if (/-\.->|-\.-/.test(code)) {
    pushItem("dashed-line", "#475569", "Async / optional flow");
  }
  if (/==>/.test(code)) {
    pushItem("thick-line", "#1e3a5f", "Primary data path");
  }

  // Subgraph ID -> readable title
  const subgraphTitles = new Map<string, string>();
  const subRegex = /\bsubgraph\s+([A-Za-z0-9_-]+)\s*\[\s*["']?([^"'\]]+)["']?\s*\]/g;
  let m: RegExpExecArray | null;
  while ((m = subRegex.exec(code)) !== null) {
    subgraphTitles.set(m[1], m[2].trim());
  }

  // Styled subgraphs / nodes: style <id> fill:...,stroke:#...,stroke-dasharray:...
  const styleRegex = /^\s*style\s+([A-Za-z0-9_-]+)\s+(.+)$/gm;
  while ((m = styleRegex.exec(code)) !== null) {
    if (items.length >= 10) break;
    const targetId = m[1];
    const props = m[2];
    const strokeMatch = props.match(/stroke\s*:\s*(#[0-9a-fA-F]{3,8}|[a-zA-Z]+)/i);
    const fillMatch = props.match(/fill\s*:\s*(#[0-9a-fA-F]{3,8}|[a-zA-Z]+)/i);
    const color =
      (strokeMatch && strokeMatch[1]) ||
      (fillMatch && fillMatch[1] !== "#ffffff" && fillMatch[1] !== "white" ? fillMatch[1] : "") ||
      "#64748b";
    const isDashed = /stroke-dasharray/i.test(props);
    const title = subgraphTitles.get(targetId) || targetId;
    pushItem(isDashed ? "dashed-box" : "color-box", color, title);
  }

  return items.slice(0, 10);
}

function parseSvgViewBox(svgEl: SVGSVGElement): [number, number, number, number] {
  const vb = svgEl.getAttribute("viewBox");
  if (vb) {
    const nums = vb.trim().split(/[\s,]+/).map(Number);
    if (nums.length === 4 && nums.every((n) => Number.isFinite(n)) && nums[2] > 0 && nums[3] > 0) {
      return [nums[0], nums[1], nums[2], nums[3]];
    }
  }
  const w = parseFloat(svgEl.getAttribute("width") || "800") || 800;
  const h = parseFloat(svgEl.getAttribute("height") || "500") || 500;
  return [0, 0, w, h];
}

function el(
  doc: XMLDocument,
  tag: string,
  attrs: Record<string, string | number>
): SVGElement {
  const node = doc.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  return node;
}

/**
 * Composes a clean vector legend bar beneath the rendered Mermaid SVG
 * so it appears in live preview as well as SVG and high-DPI PNG exports.
 */
export function composeSvgWithLegend(
  svgString: string,
  legend: LegendConfig,
  fontFamily: string
): string {
  if (!svgString || !legend.enabled || legend.items.length === 0) {
    return svgString;
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(svgString, "image/svg+xml");
  const svgEl = doc.querySelector("svg");
  if (!svgEl || doc.querySelector("parsererror")) {
    return svgString;
  }

  const existing = svgEl.querySelector("#thesissketch-legend");
  if (existing) existing.remove();

  const [minX, minY, vbW, vbH] = parseSvgViewBox(svgEl);

  const legendW = Math.max(vbW, 540);
  const padX = 16;
  const padY = 12;
  const hasTitle = legend.title.trim().length > 0;
  const titleOffset = hasTitle ? 22 : 0;
  const rowHeight = 24;
  const maxContentW = legendW - padX * 2;

  // Lay out items into wrapped rows
  type Positioned = { item: LegendItem; x: number; y: number; w: number };
  const rows: Positioned[][] = [[]];
  let cursorX = 0;

  for (const item of legend.items) {
    const labelText = item.label.trim() || "Item";
    const itemW = Math.min(maxContentW, Math.max(115, 36 + labelText.length * 7.1 + 18));
    const currentRow = rows[rows.length - 1];
    if (currentRow.length > 0 && cursorX + itemW > maxContentW) {
      rows.push([]);
      cursorX = 0;
    }
    const rowIdx = rows.length - 1;
    rows[rowIdx].push({
      item,
      x: padX + cursorX,
      y: padY + titleOffset + rowIdx * rowHeight,
      w: itemW,
    });
    cursorX += itemW + 8;
  }

  const legendH = padY * 2 + titleOffset + rows.length * rowHeight;
  const gapTop = 18;
  const legendX = vbW >= legendW ? minX : minX - (legendW - vbW) / 2;
  const legendY = minY + vbH + gapTop;

  const group = el(doc, "g", {
    id: "thesissketch-legend",
    transform: `translate(${legendX}, ${legendY})`,
  });

  group.appendChild(
    el(doc, "rect", {
      x: 0,
      y: 0,
      width: legendW,
      height: legendH,
      rx: 8,
      fill: "#FAF9F7",
      stroke: "#D6D3D1",
      "stroke-width": 1.2,
    })
  );

  if (hasTitle) {
    const titleNode = el(doc, "text", {
      x: padX,
      y: padY + 11,
      fill: "#44403C",
      "font-family": fontFamily,
      "font-size": 11,
      "font-weight": 700,
      "letter-spacing": "0.04em",
    });
    titleNode.textContent = legend.title.trim().toUpperCase();
    group.appendChild(titleNode);
  }

  for (const row of rows) {
    for (const pos of row) {
      const { item, x, y } = pos;
      const cy = y + 11;
      const color = item.color || "#334155";

      if (
        item.kind === "solid-line" ||
        item.kind === "dashed-line" ||
        item.kind === "dotted-line" ||
        item.kind === "thick-line"
      ) {
        const lineAttrs: Record<string, string | number> = {
          x1: x,
          y1: cy,
          x2: x + 22,
          y2: cy,
          stroke: color,
          "stroke-width": item.kind === "thick-line" ? 3.2 : 2,
          "stroke-linecap": "round",
        };
        if (item.kind === "dashed-line") {
          lineAttrs["stroke-dasharray"] = "5 3.5";
        } else if (item.kind === "dotted-line") {
          lineAttrs["stroke-dasharray"] = "1.5 3.5";
        }
        group.appendChild(el(doc, "line", lineAttrs));
        group.appendChild(
          el(doc, "polygon", {
            points: `${x + 21},${cy - 3.5} ${x + 27},${cy} ${x + 21},${cy + 3.5}`,
            fill: color,
          })
        );
      } else {
        const boxAttrs: Record<string, string | number> = {
          x: x + 2,
          y: cy - 6.5,
          width: 22,
          height: 13,
          rx: 3,
          fill: color,
          "fill-opacity": item.kind === "dashed-box" ? 0.1 : 0.22,
          stroke: color,
          "stroke-width": 1.6,
        };
        if (item.kind === "dashed-box") {
          boxAttrs["stroke-dasharray"] = "4 2";
        }
        group.appendChild(el(doc, "rect", boxAttrs));
      }

      const labelNode = el(doc, "text", {
        x: x + 34,
        y: cy + 4,
        fill: "#292524",
        "font-family": fontFamily,
        "font-size": 12,
        "font-weight": 500,
      });
      labelNode.textContent = item.label.trim() || "Item";
      group.appendChild(labelNode);
    }
  }

  svgEl.appendChild(group);

  const newMinX = Math.min(minX, legendX);
  const newW = Math.max(vbW, legendW);
  const newH = vbH + gapTop + legendH + 8;

  svgEl.setAttribute("viewBox", `${newMinX} ${minY} ${newW} ${newH}`);
  svgEl.setAttribute("width", String(Math.ceil(newW)));
  svgEl.setAttribute("height", String(Math.ceil(newH)));

  return new XMLSerializer().serializeToString(svgEl);
}
