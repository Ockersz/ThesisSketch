# AI Diagram Prompt for ThesisSketch

Copy the prompt below into ChatGPT, Claude, or Gemini, replace the last line with a short description of your system, and paste the generated Mermaid code into [ThesisSketch](https://ockersz.github.io/ThesisSketch/).

```text
Generate a clean, valid Mermaid v11 diagram for ThesisSketch.

Output rules:
1. Return ONLY raw Mermaid code inside a single ```mermaid code block. Do not add explanations outside the code block.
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
- AWS: logos:aws-s3, logos:aws-cloudfront, logos:aws-ecs, logos:aws-ec2, logos:aws-lambda, logos:aws-rds, logos:aws-sqs, logos:aws-api-gateway, logos:aws-dynamodb, logos:aws-cloudwatch, logos:aws-route53, logos:aws-iam, logos:aws
- Cloud & DevOps: logos:google-cloud, logos:microsoft-azure, logos:cloudflare-icon, logos:docker-icon, logos:kubernetes, logos:nginx, logos:vercel-icon, logos:github-icon, logos:gitlab, logos:github-actions
- Databases: logos:postgresql, logos:mysql-icon, logos:mongodb-icon, logos:redis, logos:kafka-icon, logos:rabbitmq-icon, logos:firebase, logos:supabase-icon
- AI & SaaS: logos:openai-icon, logos:google-gemini, logos:jira, logos:slack-icon, logos:stripe, logos:shopify
- Frameworks: logos:react, logos:nextjs-icon, logos:nodejs-icon, logos:spring-icon, logos:python, logos:typescript-icon

Diagram to generate:
[DESCRIBE YOUR SYSTEM, DATABASE, OR FLOW HERE]
```
