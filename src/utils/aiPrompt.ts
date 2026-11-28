import { ICON_CATALOG, ICON_CATEGORIES } from "../data/iconPack";

export function buildAiPrompt(userRequest = ""): string {
  const iconLines = ICON_CATEGORIES.map((category) => {
    const ids = ICON_CATALOG.filter((i) => i.category === category)
      .map((i) => `logos:${i.id}`)
      .join(", ");
    return `- ${category}: ${ids}`;
  }).join("\n");

  const trimmedRequest = userRequest.trim();
  const requestBlock = trimmedRequest
    ? trimmedRequest
    : "[DESCRIBE YOUR SYSTEM, DATABASE, OR FLOW HERE]";

  return `Generate a clean, valid Mermaid v11 diagram for ThesisSketch.

Output rules:
1. Return ONLY raw Mermaid code inside a single \`\`\`mermaid code block. Do not add explanations outside the code block.
2. Supported diagram types:
   - flowchart TD / flowchart LR (system architecture, methodology, RAG/ML, user flows)
   - architecture-beta (cloud & SaaS architectures using the bundled icons below)
   - erDiagram (database schemas with PK/FK/UK attributes)
   - sequenceDiagram (API auth, checkout, service calls)
   - classDiagram, stateDiagram-v2, gantt
3. Flowchart syntax rules:
   - Quote any node label that contains parentheses, slashes, colons, or special characters: e.g. A["API Gateway (REST / JSON)"].
   - Group related tiers with subgraph Name["Label"] ... end.
4. Cloud architecture (architecture-beta) syntax rules:
   - Use ONLY the icon IDs listed below (do not invent icon names).
   - Keep groups flat side-by-side (do not nest groups inside groups) and connect nodes with explicit port directions like a:R --> L:b and b:B --> T:c.
   - Example:
     architecture-beta
       group edge(logos:aws-cloudfront)[Edge]
       group vpc(logos:aws)[AWS VPC]
       service cf(logos:aws-cloudfront)[CloudFront] in edge
       service api(logos:aws-ecs)[ECS API] in vpc
       service db(logos:aws-rds)[RDS Postgres] in vpc
       cf:R --> L:api
       api:B --> T:db

Available bundled icons for architecture-beta:
${iconLines}

Diagram to generate:
${requestBlock}`;
}
