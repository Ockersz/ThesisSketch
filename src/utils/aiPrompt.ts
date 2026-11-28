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
1. Return ONE \`\`\`mermaid code block containing raw, valid Mermaid v11 syntax.
2. Immediately below the code block, include a short "Recommended ThesisSketch Settings" section (3-4 bullet points) telling the user which toolbar settings to pick for the cleanest export:
   - Layout: Tell them to pick "Layout: Complex (ELK)" for 8+ table ER diagrams or 10+ service nested cloud architectures, or "Layout: Standard" for smaller diagrams.
   - Theme: Tell them to pick "IEEE Print" for bound academic/thesis reports and large ER schemas (highest black-and-white contrast), "Academic Blue" for color system/cloud diagrams, or "Viva Slides" for presentations.
   - Export Scale: Recommend "4x (400 DPI)" for large/complex diagrams (10+ nodes or tables) so text and 1px lines stay sharp when scaled down in Word/Docs, "3x (300 DPI)" for standard diagrams, or "SVG" for LaTeX/Overleaf.
   - Legend: If the diagram uses color-coded tiers or solid vs. dashed/dotted lines, remind them to click "Legend -> Auto-detect from diagram" in the preview bar.
3. Never invent icon names. Use ONLY the bundled \`logos:*\` icon IDs listed at the bottom of this prompt (or the 5 built-in generic icons for architecture-beta: ${builtinIcons}).

Choosing the right diagram type and layout:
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

B) Database Schemas (\`erDiagram\`):
   - For small schemas (3-7 tables): standard \`erDiagram\` works well.
   - For LARGE schemas (8+ tables): ALWAYS add the ELK frontmatter (\`---\nconfig:\n  layout: elk\n---\`) AND put \`direction LR\` on the line right after \`erDiagram\` so the diagram renders in a wide landscape layout instead of a tall narrow vertical strip that shrinks in Word/PDF.
   - Keep each table focused on PK, FK, UK, and 3-6 key columns. If a system has 15+ tables for a thesis report, also mention that splitting it into 2 chapter figures (6-8 tables each) makes the text larger in print.

C) Compact Flat Cloud Topologies (\`architecture-beta\`):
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

D) UML Use Case Diagrams (Strict University-Level UML 2.5 Standards):
   - Always include \`---\nconfig:\n  layout: elk\n---\` at the top of \`flowchart LR\` so LEFT, SYS, and RIGHT stay in strict 3-column horizontal order.
   - Actor Placement (CRITICAL):
     * Primary actors (human roles who initiate system goals) MUST go ONLY on the LEFT inside an invisible column subgraph:
       subgraph LEFT[" "]
         direction TB
         CUST@{ icon: "logos:uml-actor", label: "Customer", pos: "b", h: 56 }
       end
     * Secondary / supporting actors (external systems, APIs, payment gateways) MUST go ONLY on the RIGHT inside an invisible column subgraph:
       subgraph RIGHT[" "]
         direction TB
         PAY@{ icon: "logos:uml-actor", label: "«service» Payment Gateway", pos: "b", h: 56 }
       end
     * Style both actor columns invisible: \`style LEFT fill:transparent,stroke:none\` and \`style RIGHT fill:transparent,stroke:none\`.
     * NEVER place actors inside the system boundary or above/below the system boundary.
     * Do NOT add \`form: "rounded"\` on \`uml-actor\` so stick figures render cleanly without a box. Use singular noun role names.
   - System Boundary & Use Cases:
     * Put all use cases inside ONE single solid boundary: \`subgraph SYS["System Name"] ... direction TB ... end\` styled \`style SYS fill:#ffffff,stroke:#1e293b,stroke-width:1.5px\`.
     * Name use cases as Verb + Noun inside oval stadium nodes: \`UC1(["Place Order"])\`.
   - Exact UML 2.5 Relationships & Arrow Directions:
     * Actor to Use Case: undirected solid line (\`---\`), NEVER arrows (\`-->\`). Never connect two use cases with a plain solid line.
     * Mandatory reuse (\`«include»\`, never \`«includes»\`): dashed arrow from Base -> Included: \`UC_ORDER -.->|"«include»"| UC_PAY\`.
     * Optional / conditional (\`«extend»\`, never \`«extends»\`): dashed arrow from Extending -> Base: \`UC_PROMO -.->|"«extend»"| UC_ORDER\`.
     * Always use Unicode guillemets (\`«include»\`, \`«extend»\`, \`«service»\`) instead of \`<<...>>\` so SVG never strips angle brackets.
   - In Recommended ThesisSketch Settings, recommend Theme: "IEEE Print" and Layout: "Standard" (or "Complex (ELK)" for 10+ use cases).

E) Other UML 2.5 Diagrams:
   - \`classDiagram\`: Include visibility (\`+\`, \`-\`, \`#\`, \`~\`), types, multiplicities (\`"1"\`, \`"0..*"\`, \`"1..*"\`), and exact arrows (Inheritance \`<|--\`, Realization \`<|..\`, Composition \`*--\` with filled diamond on the WHOLE end, Aggregation \`o--\` with hollow diamond on the WHOLE end, Association \`-->\`, Dependency \`..>\`).
   - \`sequenceDiagram\`: Use sync (\`->>\`), async (\`-)\`), dashed return (\`-->>\`), activation bars (\`+\`/\`-\`), and \`alt\`/\`opt\`/\`loop\` frames with \`[guard]\` conditions.
   - \`stateDiagram-v2\`: Name states as nouns/adjectives (\`Draft\`, \`Pending\`, \`Approved\`), never put triggers/guards leaving \`[*]\`, and format transitions as \`trigger [guard] / action\`.
   - Activity Diagram (\`flowchart TD\`): Use \`([Start])\`/\`([End])\`, action verb nodes, and \`[guard]\` labels on outgoing decision edges (\`"[Yes]"\`, \`"[No]"\`).
   - \`gantt\`: Project/thesis timelines.

Available bundled icons (${ICON_CATALOG.length} total, use \`logos:<id>\` in both flowchart icon nodes and architecture-beta):
${iconLines}

Built-in generic icons for architecture-beta only (no \`logos:\` prefix):
- ${builtinIcons}

Diagram to generate:
${requestBlock}`;
}
