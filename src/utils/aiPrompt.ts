import { BUILTIN_ARCH_ICONS, ICON_CATALOG, ICON_CATEGORIES } from "../data/iconPack";

export function buildAiPrompt(userRequest = ""): string {
  const iconLines = ICON_CATEGORIES.map((category) => {
    const ids = ICON_CATALOG.filter((i) => i.category === category)
      .map((i) => `logos:${i.id}`)
      .join(", ");
    return `- ${category}: ${ids}`;
  }).join("\n");

  const builtinIcons = BUILTIN_ARCH_ICONS.join(", ");

  const trimmedRequest = userRequest.trim();
  const requestBlock = trimmedRequest
    ? trimmedRequest
    : "[DESCRIBE YOUR SYSTEM, DATABASE, OR FLOW HERE]";

  return `Generate a clean, well-spaced, valid Mermaid v11 diagram for ThesisSketch.

Output rules:
1. Return ONLY raw Mermaid v11 code inside a single \`\`\`mermaid code block. Do not add explanations outside the code block.
2. Never invent icon names. Use ONLY the bundled \`logos:*\` icon IDs listed at the bottom of this prompt (or the 5 built-in generic icons for architecture-beta: ${builtinIcons}).

Choosing the right diagram type:
A) Cloud & Multi-Tier Architectures with VPCs, Subnets, Load Balancing, or Labeled Arrows (PREFERRED):
   Use \`flowchart LR\` (or \`flowchart TD\`) with Mermaid v11 icon nodes:
     nodeId@{ icon: "logos:<icon-id>", form: "rounded", label: "Short Label", pos: "b", h: 48 }
   Why: \`flowchart\` supports nested \`subgraph\` tiers (Region -> VPC -> Public/Private/DB Subnets), 1-to-many fan-out, many-to-1 fan-in, and labeled arrows (\`-->|HTTPS|\`) with zero overlapping boxes.

   For COMPLEX / ENTERPRISE multi-tier architectures (10+ services, nested VPC/Subnets, Shared Services, External APIs):
   - Add this YAML frontmatter at the very top so ThesisSketch uses the ELK orthogonal layout engine:
     ---
     config:
       layout: elk
     ---
   - Nest \`subgraph\` boundaries cleanly (e.g. \`AWS Cloud -> Region -> VPC -> Public Subnets / Private App Subnets / Private DB Subnets\`, plus \`Shared Services\` and \`External Services\`).
   - Add subtle pastel \`style <SubgraphId> fill:#...,stroke:#...,stroke-dasharray: 5 5\` lines at the bottom so each security/network boundary is visually distinct.

   Rules for flowchart icon nodes:
   - Supported \`form\` values: "rounded", "square", "circle".
   - Supported \`pos\` values: "b" (label below icon) or "t" (label above icon). Keep \`h: 48\` (or 56).
   - Keep labels concise (2-4 words). Quote subgraph titles that contain spaces or parentheses: \`subgraph VPC["AWS VPC (us-east-1)"]\`.
   - For standard non-icon flowchart nodes, quote any label containing parentheses, slashes, colons, or symbols: \`A["API Gateway (REST / JSON)"]\`.
   Example (clean multi-tier AWS architecture with zero overlap):
   \`\`\`mermaid
   flowchart LR
     r53@{ icon: "logos:aws-route53", form: "rounded", label: "Route 53 DNS", pos: "b", h: 48 }
     subgraph VPC["AWS VPC"]
       alb@{ icon: "logos:aws-elb", form: "rounded", label: "Application Load Balancer", pos: "b", h: 48 }
       subgraph AppTier["EC2 App Tier"]
         ec2_1@{ icon: "logos:aws-ec2", form: "rounded", label: "EC2 Instance 1", pos: "b", h: 48 }
         ec2_2@{ icon: "logos:aws-ec2", form: "rounded", label: "EC2 Instance 2", pos: "b", h: 48 }
       end
       rds@{ icon: "logos:aws-rds", form: "rounded", label: "RDS PostgreSQL", pos: "b", h: 48 }
     end
     r53 -->|HTTPS| alb
     alb --> ec2_1
     alb --> ec2_2
     ec2_1 -->|SQL| rds
     ec2_2 -->|SQL| rds
   \`\`\`

B) Compact Flat Cloud Topologies (\`architecture-beta\`):
   Use \`architecture-beta\` ONLY for simple flat topologies, and follow these anti-overlap rules strictly:
   1. NEVER wrap a single service in its own 1-service \`group\` (side-by-side 1-service groups collide their dashed borders). Only create a \`group\` when it holds 2 or more services.
   2. NEVER connect 2 edges out of the same port (e.g. two arrows leaving \`alb:R\`) or 2 edges into the same port (e.g. two arrows entering \`rds:L\`). Always insert a \`junction\` node for fan-out or fan-in:
      \`\`\`mermaid
      architecture-beta
        service r53(logos:aws-route53)[Route 53]
        service alb(logos:aws-elb)[ALB]
        junction j_fanout
        group app(logos:aws-ec2)[EC2 App Tier]
        service ec2_1(logos:aws-ec2)[EC2 Instance 1] in app
        service ec2_2(logos:aws-ec2)[EC2 Instance 2] in app
        junction j_fanin
        service rds(logos:aws-rds)[RDS Primary]

        r53:R --> L:alb
        alb:R -- L:j_fanout
        j_fanout:T --> L:ec2_1
        j_fanout:B --> L:ec2_2
        ec2_1:R --> T:j_fanin
        ec2_2:R --> B:j_fanin
        j_fanin:R --> L:rds
      \`\`\`
   3. Keep groups flat (do not nest groups inside groups) and never reference a \`group\` ID directly in an edge (use \`serviceId{group}:R --> L:target\` if connecting to a group border).

C) Other supported Mermaid diagram types:
   - \`erDiagram\` (database schemas with PK/FK/UK attributes)
   - \`sequenceDiagram\` (API auth, checkout, service calls)
   - \`classDiagram\`, \`stateDiagram-v2\`, \`gantt\`

Available bundled icons (${ICON_CATALOG.length} total, use \`logos:<id>\` in both flowchart icon nodes and architecture-beta):
${iconLines}

Built-in generic icons for architecture-beta only (no \`logos:\` prefix):
- ${builtinIcons}

Diagram to generate:
${requestBlock}`;
}
