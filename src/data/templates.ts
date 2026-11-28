export type TemplateCategory =
  | "Proposal & Planning"
  | "System Architecture"
  | "AI & Machine Learning"
  | "UML & Database"
  | "Testing & Evaluation";

export interface DiagramTemplate {
  id: string;
  title: string;
  category: TemplateCategory;
  diagramType: string;
  description: string;
  defaultCaption: string;
  code: string;
}

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  "Proposal & Planning",
  "System Architecture",
  "AI & Machine Learning",
  "UML & Database",
  "Testing & Evaluation",
];

export const DIAGRAM_TEMPLATES: DiagramTemplate[] = [
  // 1. Proposal & Planning (5)
  {
    id: "research-methodology",
    title: "Research Methodology Flowchart",
    category: "Proposal & Planning",
    diagramType: "Flowchart",
    description: "Research workflow from problem definition through system build and evaluation.",
    defaultCaption: "Proposed research methodology and validation workflow.",
    code: `flowchart TD
  A["1. Problem Identification & Research Questions"] --> B["2. Systematic Literature Review"]
  B --> C["3. Gap Analysis & Hypothesis"]
  C --> D["4. System Architecture & Prototype Design"]
  D --> E["5. Implementation & Integration"]
  E --> F{"6. Evaluation Criteria Met?"}
  F -- "No (Refine)" --> D
  F -- "Yes" --> G["7. Quantitative & Qualitative Analysis"]
  G --> H["8. Thesis Documentation & Viva Defense"]`,
  },
  {
    id: "prisma-screening",
    title: "PRISMA Literature Screening Flow",
    category: "Proposal & Planning",
    diagramType: "Flowchart",
    description: "PRISMA 2020 systematic literature review identification, screening, and inclusion flow.",
    defaultCaption: "PRISMA flow diagram illustrating study selection and exclusion criteria.",
    code: `flowchart TD
  subgraph Identification
    DB1["IEEE Xplore (n = 142)"] --> MERGE["Combined Records (n = 368)"]
    DB2["ACM Digital Library (n = 118)"] --> MERGE
    DB3["Google Scholar / arXiv (n = 108)"] --> MERGE
  end
  MERGE --> DEDUP["Duplicates Removed (n = 74)"]
  DEDUP --> SCREEN["Title & Abstract Screened (n = 294)"]
  SCREEN -->|"Excluded (n = 212)"| EX1["Out of Scope / Non-Peer-Reviewed"]
  SCREEN --> ELIG["Full-Text Assessed for Eligibility (n = 82)"]
  ELIG -->|"Excluded (n = 49)"| EX2["Insufficient Evaluation / No Dataset"]
  ELIG --> INC["Final Studies Included in Synthesis (n = 33)"]`,
  },
  {
    id: "fyp-gantt-schedule",
    title: "24-Week FYP Gantt Timeline",
    category: "Proposal & Planning",
    diagramType: "Gantt",
    description: "Two-semester project schedule covering proposal, literature review, build, testing, and viva.",
    defaultCaption: "Project schedule across 24 weeks from proposal to final defense.",
    code: `gantt
  title Final-Year Project Schedule
  dateFormat  YYYY-MM-DD
  section Phase 1: Research
    Topic Selection & Proposal       :done,    p1, 2026-01-05, 14d
    Literature Review & Gap Analysis :active,  p2, 2026-01-19, 28d
    Requirements & System Design     :         p3, 2026-02-16, 21d
  section Phase 2: Engineering
    Core Backend & Data Layer        :         e1, 2026-03-09, 28d
    Frontend UI & API Integration    :         e2, 2026-03-23, 28d
    Security Hardening & Polish      :         e3, 2026-04-20, 14d
  section Phase 3: Evaluation
    Unit, Integration & UAT Testing  :         t1, 2026-05-04, 14d
    Dissertation Writing & Proofing  :         t2, 2026-05-11, 21d
    Viva Preparation & Defense       :milestone, m1, 2026-06-01, 7d`,
  },
  {
    id: "conceptual-framework",
    title: "Conceptual Research Framework",
    category: "Proposal & Planning",
    diagramType: "Flowchart",
    description: "Independent, mediating, and dependent variables for quantitative or mixed-method theses.",
    defaultCaption: "Conceptual framework mapping independent variables to measured system outcomes.",
    code: `flowchart LR
  subgraph IV["Independent Variables"]
    IV1["System Usability"]
    IV2["Response Latency"]
    IV3["Automation Accuracy"]
  end
  subgraph MV["Mediating Factors"]
    MV1["User Trust & Adoption"]
    MV2["Workflow Efficiency"]
  end
  subgraph DV["Dependent Outcomes"]
    DV1["Task Completion Rate"]
    DV2["Overall User Satisfaction"]
  end
  IV1 --> MV1
  IV2 --> MV2
  IV3 --> MV1
  IV3 --> MV2
  MV1 --> DV1
  MV1 --> DV2
  MV2 --> DV1
  MV2 --> DV2`,
  },
  {
    id: "agile-sprint-cycle",
    title: "Iterative Agile FYP Workflow",
    category: "Proposal & Planning",
    diagramType: "Flowchart",
    description: "Sprint-based software development cycle for methodology justification.",
    defaultCaption: "Iterative Agile sprint lifecycle adopted during system development.",
    code: `flowchart LR
  BL["Product Backlog"] --> SP["Sprint Planning"]
  SP --> DEV["Design & Implementation"]
  DEV --> REV["Supervisor Demo & Code Review"]
  REV --> TEST["Automated Testing & QA"]
  TEST -->|"Feedback / Next Feature"| BL
  TEST -->|"Release Candidate"| REL["Production / Evaluation Build"]`,
  },

  // 2. System Architecture (12)
  {
    id: "aws-ai-platform-complex",
    title: "AI Platform on AWS (Complex ELK)",
    category: "System Architecture",
    diagramType: "Flowchart (ELK)",
    description: "Multi-tier AWS VPC, public/private/DB subnets, ECS Fargate tasks, RDS, SQS, EventBridge, Bedrock, shared services, and external APIs.",
    defaultCaption: "Enterprise AI platform architecture on AWS with VPC subnets, ECS Fargate, Bedrock, and external integrations.",
    code: `---
config:
  layout: elk
---
flowchart LR
  user["Merchant / Agency"]
  mcp["ChatGPT / Claude MCP"]
  gitlab@{ icon: "logos:gitlab-icon", form: "rounded", label: "GitLab CI", pos: "b", h: 48 }

  subgraph AWS["AWS Cloud"]
    cf_web@{ icon: "logos:aws-cloudfront", form: "rounded", label: "CloudFront Web", pos: "b", h: 48 }
    cf_api@{ icon: "logos:aws-cloudfront", form: "rounded", label: "CloudFront App + API", pos: "b", h: 48 }
    waf@{ icon: "logos:aws-waf", form: "rounded", label: "AWS WAF", pos: "b", h: 48 }
    r53@{ icon: "logos:aws-route53", form: "rounded", label: "Route 53 DNS", pos: "b", h: 48 }
    iam@{ icon: "logos:aws-iam", form: "rounded", label: "IAM Role (OIDC)", pos: "b", h: 48 }

    subgraph Region["Region: us-east-1"]
      s3_land@{ icon: "logos:aws-s3", form: "rounded", label: "S3 Landing", pos: "b", h: 48 }
      s3_spa@{ icon: "logos:aws-s3", form: "rounded", label: "S3 Web SPA", pos: "b", h: 48 }

      subgraph VPC["VPC (2 AZs)"]
        subgraph PubSub["Public Subnets"]
          nat["NAT Gateway"]
        end
        subgraph AppSub["Private App Subnets"]
          alb@{ icon: "logos:aws-elb", form: "rounded", label: "Internal ALB", pos: "b", h: 48 }
          subgraph ECS["ECS Cluster on Fargate"]
            api@{ icon: "logos:aws-fargate", form: "rounded", label: "API Service", pos: "b", h: 48 }
            worker@{ icon: "logos:aws-fargate", form: "rounded", label: "Worker Tasks", pos: "b", h: 48 }
            catalog@{ icon: "logos:aws-fargate", form: "rounded", label: "Catalog Tasks", pos: "b", h: 48 }
            tracking@{ icon: "logos:aws-fargate", form: "rounded", label: "Tracking Tasks", pos: "b", h: 48 }
          end
        end
        subgraph DbSub["Private Database Subnets"]
          rds@{ icon: "logos:aws-rds", form: "rounded", label: "RDS PostgreSQL 17", pos: "b", h: 48 }
          standby@{ icon: "logos:aws-rds", form: "rounded", label: "Standby Multi-AZ", pos: "b", h: 48 }
        end
      end

      eb@{ icon: "logos:aws-eventbridge", form: "rounded", label: "EventBridge", pos: "b", h: 48 }
      sqs@{ icon: "logos:aws-sqs", form: "rounded", label: "Amazon SQS", pos: "b", h: 48 }
      bedrock@{ icon: "logos:aws-bedrock", form: "rounded", label: "Amazon Bedrock", pos: "b", h: 48 }

      subgraph Shared["Shared Services"]
        secrets@{ icon: "logos:aws-secrets-manager", form: "rounded", label: "Secrets Manager", pos: "b", h: 48 }
        cw@{ icon: "logos:aws-cloudwatch", form: "rounded", label: "CloudWatch", pos: "b", h: 48 }
        sns@{ icon: "logos:aws-sns", form: "rounded", label: "Amazon SNS", pos: "b", h: 48 }
        ses@{ icon: "logos:aws-ses", form: "rounded", label: "Amazon SES", pos: "b", h: 48 }
      end
    end
  end

  subgraph External["External Services"]
    openai@{ icon: "logos:openai-icon", form: "rounded", label: "OpenAI", pos: "b", h: 48 }
    gemini@{ icon: "logos:google-gemini", form: "rounded", label: "Gemini API", pos: "b", h: 48 }
    shopify@{ icon: "logos:shopify", form: "rounded", label: "Shopify", pos: "b", h: 48 }
    slack@{ icon: "logos:slack-icon", form: "rounded", label: "Slack Alerts", pos: "b", h: 48 }
    stripe@{ icon: "logos:stripe", form: "rounded", label: "Stripe Billing", pos: "b", h: 48 }
  end

  user --> cf_web
  user --> cf_api
  mcp -->|MCP| cf_api
  r53 --> cf_api
  waf -->|Web ACL| cf_api
  cf_web -->|Static| s3_land
  cf_api -->|Static| s3_spa
  cf_api -->|VPC Origin| alb
  alb --> api
  api -->|Send| sqs
  sqs -->|Pull| worker
  sqs -->|Pull| catalog
  sqs -->|Pull| tracking
  eb -->|RunTask| tracking
  api -->|SQL over TLS| rds
  worker -->|SQL over TLS| rds
  rds -->|Replicate| standby
  api -->|Converse API| bedrock
  api -->|HTTPS| nat
  nat -->|HTTPS| openai
  nat --> gemini
  nat --> shopify
  nat --> stripe
  cw --> sns
  sns --> slack
  gitlab -->|OIDC| iam
  iam -->|Deploy| ECS

  style AWS fill:#ffffff,stroke:#475569,stroke-dasharray: 5 5
  style Region fill:#f8fafc,stroke:#14b8a6,stroke-dasharray: 4 4
  style VPC fill:#faf5ff,stroke:#8b5cf6
  style PubSub fill:#f0fdf4,stroke:#22c55e
  style AppSub fill:#ecfeff,stroke:#06b6d4
  style ECS fill:#fff7ed,stroke:#f97316
  style DbSub fill:#eff6ff,stroke:#3b82f6
  style Shared fill:#f8fafc,stroke:#94a3b8
  style External fill:#ffffff,stroke:#64748b,stroke-dasharray: 4 4`,
  },
  {
    id: "aws-cloud-icons",
    title: "AWS AI Platform (Cloud Icons)",
    category: "System Architecture",
    diagramType: "Architecture",
    description: "AWS CloudFront, S3, ECS Fargate, RDS, SQS, and external AI/API integrations with official logos.",
    defaultCaption: "Cloud platform architecture on AWS showing edge CDN, containers, queues, and external AI APIs.",
    code: `architecture-beta
  group edge(logos:aws-cloudfront)[Edge & Storage]
  group vpc(logos:aws)[AWS VPC]

  service cf(logos:aws-cloudfront)[CloudFront] in edge
  service s3(logos:aws-s3)[Amazon S3] in edge
  service alb(logos:aws-api-gateway)[API Gateway] in vpc
  service ecs(logos:aws-ecs)[ECS Fargate] in vpc
  service rds(logos:aws-rds)[RDS Postgres] in vpc
  service sqs(logos:aws-sqs)[Amazon SQS] in vpc
  service ai(logos:openai-icon)[LLM API]

  cf:T -- B:s3
  cf:R --> L:alb
  alb:R --> L:ecs
  ecs:B --> T:rds
  ecs:R --> L:sqs
  sqs:R --> L:ai`,
  },
  {
    id: "aws-ha-flowchart-icons",
    title: "AWS HA Web Tier (Flowchart + Icons)",
    category: "System Architecture",
    diagramType: "Flowchart",
    description: "Route 53, CloudFront, ALB, dual EC2 instances, RDS, and Redis cache using flowchart icon nodes.",
    defaultCaption: "High-availability AWS web architecture with load-balanced EC2 instances and RDS persistence.",
    code: `flowchart LR
  r53@{ icon: "logos:aws-route53", form: "rounded", label: "Route 53 DNS", pos: "b", h: 48 }
  cf@{ icon: "logos:aws-cloudfront", form: "rounded", label: "CloudFront CDN", pos: "b", h: 48 }

  subgraph VPC["AWS VPC"]
    alb@{ icon: "logos:aws-elb", form: "rounded", label: "Application Load Balancer", pos: "b", h: 48 }
    subgraph AppTier["EC2 App Tier"]
      ec2_1@{ icon: "logos:aws-ec2", form: "rounded", label: "EC2 Instance 1", pos: "b", h: 48 }
      ec2_2@{ icon: "logos:aws-ec2", form: "rounded", label: "EC2 Instance 2", pos: "b", h: 48 }
    end
    subgraph DataTier["Data Tier"]
      rds@{ icon: "logos:aws-rds", form: "rounded", label: "RDS PostgreSQL", pos: "b", h: 48 }
      redis@{ icon: "logos:redis", form: "rounded", label: "Redis Cache", pos: "b", h: 48 }
    end
  end

  r53 -->|DNS| cf
  cf -->|HTTPS| alb
  alb --> ec2_1
  alb --> ec2_2
  ec2_1 -->|SQL| rds
  ec2_2 -->|SQL| rds
  ec2_1 -->|Cache| redis
  ec2_2 -->|Cache| redis`,
  },
  {
    id: "cloud-native-icons",
    title: "Cloud Native Stack (GCP & K8s Icons)",
    category: "System Architecture",
    diagramType: "Architecture",
    description: "Cloudflare edge, Kubernetes cluster, PostgreSQL, Redis cache, and Kafka streaming.",
    defaultCaption: "Cloud-native architecture combining edge routing, Kubernetes workloads, and managed data stores.",
    code: `architecture-beta
  group edge(logos:cloudflare-icon)[Edge]
  group gcp(logos:google-cloud)[Google Cloud]

  service cdn(logos:cloudflare-icon)[Cloudflare WAF] in edge
  service k8s(logos:kubernetes)[GKE Cluster] in gcp
  service pg(logos:postgresql)[PostgreSQL] in gcp
  service red(logos:redis)[Redis Cache] in gcp
  service kaf(logos:kafka-icon)[Kafka Bus] in gcp

  cdn:R --> L:k8s
  k8s:B --> T:pg
  k8s:R --> L:red
  k8s:T --> L:kaf`,
  },
  {
    id: "devops-delivery-icons",
    title: "DevOps & Team Delivery (SaaS Icons)",
    category: "System Architecture",
    diagramType: "Architecture",
    description: "Issue tracking with Jira, GitLab CI, Docker builds, AWS deployment, and Slack alerts.",
    defaultCaption: "Software delivery workflow integrating issue tracking, CI/CD, container builds, and notifications.",
    code: `architecture-beta
  service jira(logos:jira)[Jira Issues]
  service git(logos:gitlab)[GitLab CI]
  service doc(logos:docker-icon)[Docker Build]
  service aws(logos:aws)[AWS Production]
  service slack(logos:slack-icon)[Slack Alerts]

  jira:R --> L:git
  git:R --> L:doc
  doc:R --> L:aws
  aws:B --> T:slack`,
  },
  {
    id: "three-tier-web",
    title: "3-Tier Web Application Architecture",
    category: "System Architecture",
    diagramType: "Flowchart",
    description: "Separation of Presentation (React), Application API, and Data Persistence layers.",
    defaultCaption: "Three-tier web application architecture showing client, API, and database layers.",
    code: `flowchart LR
  subgraph Client["Presentation Tier"]
    WEB["React + TypeScript SPA"]
    MOB["Mobile / Responsive Client"]
  end
  subgraph App["Application Tier (REST / JSON)"]
    AUTH["JWT Auth & RBAC Middleware"]
    CTRL["Controllers & Validation"]
    SVC["Domain Services & Business Logic"]
  end
  subgraph Data["Data & Cache Tier"]
    DB[("PostgreSQL / MongoDB")]
    CACHE[("Redis Cache")]
    OBJ["Object Storage (S3)"]
  end
  WEB -->|"HTTPS / TLS"| AUTH
  MOB -->|"HTTPS / TLS"| AUTH
  AUTH --> CTRL
  CTRL --> SVC
  SVC --> DB
  SVC --> CACHE
  SVC --> OBJ`,
  },
  {
    id: "microservices-gateway",
    title: "Microservices & API Gateway",
    category: "System Architecture",
    diagramType: "Flowchart",
    description: "API Gateway routing to independent domain services with isolated databases.",
    defaultCaption: "Microservices architecture with centralized API Gateway and isolated data stores.",
    code: `flowchart TB
  CLIENT["Web / Mobile Clients"] --> GW["API Gateway (Rate Limit + JWT Verify)"]
  GW --> S1["Auth & User Service"]
  GW --> S2["Core Domain Service"]
  GW --> S3["Notification & Reporting Service"]
  S1 --> DB1[("Users DB")]
  S2 --> DB2[("Core DB")]
  S2 <-->|"Async Events"| MQ["Message Broker (RabbitMQ / Kafka)"]
  MQ --> S3
  S3 --> DB3[("Audit & Logs DB")]`,
  },
  {
    id: "iot-esp32-cloud",
    title: "IoT Edge-to-Cloud Architecture (ESP32)",
    category: "System Architecture",
    diagramType: "Flowchart",
    description: "Sensor node, ESP32 microcontroller, MQTT/HTTP broker, Cloud API, and dashboard.",
    defaultCaption: "IoT telemetry and alert pipeline from edge sensors to web dashboard.",
    code: `flowchart LR
  subgraph Edge["Hardware Edge Node"]
    SEN["Sensors (DHT22 / PIR / RFID)"] --> MCU["ESP32 Microcontroller"]
    CAM["ESP32-CAM / Actuator"] <--> MCU
  end
  subgraph Transport["Connectivity"]
    MQTT["MQTT Broker / HTTPS REST"]
  end
  subgraph Cloud["Backend & Storage"]
    API["Ingestion API Server"]
    TSDB[("Time-Series / SQL DB")]
    ALERT["Alert Engine (Telegram / Email)"]
  end
  subgraph UI["Monitoring"]
    DASH["Real-Time Web Dashboard"]
  end
  MCU -->|"Wi-Fi / TLS"| MQTT
  MQTT --> API
  API --> TSDB
  API --> ALERT
  TSDB --> DASH`,
  },
  {
    id: "clean-hexagonal",
    title: "Clean / Hexagonal Architecture",
    category: "System Architecture",
    diagramType: "Flowchart",
    description: "Ports and adapters isolating domain rules from web and database frameworks.",
    defaultCaption: "Hexagonal (Ports and Adapters) architecture isolating core domain logic.",
    code: `flowchart LR
  subgraph Inbound["Driving Adapters"]
    REST["REST Controllers"]
    CLI["CLI / Cron Jobs"]
  end
  subgraph Core["Application Core"]
    INPORT["Inbound Ports (Use Cases)"]
    DOM["Domain Entities & Rules"]
    OUTPORT["Outbound Ports (Interfaces)"]
  end
  subgraph Outbound["Driven Adapters"]
    REPO["SQL / NoSQL Repository"]
    EXT["External Email / Payment API"]
  end
  REST --> INPORT
  CLI --> INPORT
  INPORT --> DOM
  DOM --> OUTPORT
  OUTPORT --> REPO
  OUTPORT --> EXT`,
  },
  {
    id: "aws-cloud-deployment",
    title: "Cloud Deployment Topology (AWS)",
    category: "System Architecture",
    diagramType: "Flowchart",
    description: "CDN, load balancer, containerized API instances, managed RDS, and S3 storage.",
    defaultCaption: "Cloud deployment topology with load balancing and managed persistence.",
    code: `flowchart TB
  USER["End Users"] --> CDN["CloudFront CDN + Static Assets (S3)"]
  USER --> ALB["Application Load Balancer (HTTPS)"]
  subgraph VPC["Private VPC"]
    ALB --> ECS1["API Container Instance A"]
    ALB --> ECS2["API Container Instance B"]
    ECS1 --> RDS[("Managed RDS Primary")]
    ECS2 --> RDS
    RDS --> REPLICA[("Read Replica")]
  end`,
  },
  {
    id: "event-driven-cqrs",
    title: "Event-Driven Architecture (Pub/Sub)",
    category: "System Architecture",
    diagramType: "Flowchart",
    description: "Decoupled producers, event bus topics, and asynchronous worker consumers.",
    defaultCaption: "Asynchronous event-driven architecture using a central pub/sub event bus.",
    code: `flowchart LR
  P1["Order Service"] -->|"OrderCreated"| BUS["Event Bus / Kafka"]
  P2["Payment Service"] -->|"PaymentSettled"| BUS
  BUS --> C1["Inventory Worker"]
  BUS --> C2["Email & Receipt Worker"]
  BUS --> C3["Analytics Projections"]`,
  },
  {
    id: "realtime-websocket",
    title: "Real-Time WebSocket Sync Flow",
    category: "System Architecture",
    diagramType: "Flowchart",
    description: "Bidirectional WebSocket gateway with Redis pub/sub fan-out across server nodes.",
    defaultCaption: "WebSocket architecture using Redis Pub/Sub for multi-instance broadcast.",
    code: `flowchart LR
  U1["Client A"] <-->|"WS"| N1["Node Server 1"]
  U2["Client B"] <-->|"WS"| N2["Node Server 2"]
  N1 <-->|"Pub/Sub"| REDIS[("Redis Adapter")]
  N2 <-->|"Pub/Sub"| REDIS
  N1 --> DB[("Persistent DB")]
  N2 --> DB`,
  },

  // 3. AI & Machine Learning (5)
  {
    id: "rag-llm-pipeline",
    title: "RAG & LLM Agent Pipeline",
    category: "AI & Machine Learning",
    diagramType: "Flowchart",
    description: "Document chunking, embeddings, vector retrieval, prompt grounding, and LLM response.",
    defaultCaption: "Retrieval-Augmented Generation (RAG) pipeline with vector store grounding.",
    code: `flowchart TB
  subgraph Ingestion["Offline Knowledge Indexing"]
    DOC["PDFs / Docs"] --> CHUNK["Text Splitter & Chunker"]
    CHUNK --> EMB1["Embedding Model"]
    EMB1 --> VDB[("Vector Database")]
  end
  subgraph Query["Online Query Pipeline"]
    UQ["User Query"] --> EMB2["Query Embedding"]
    EMB2 -->|"Top-K Similarity"| VDB
    VDB --> CTX["Retrieved Context Chunks"]
    UQ --> PROMPT["Grounded Prompt Builder"]
    CTX --> PROMPT
    PROMPT --> LLM["LLM Inference"]
    LLM --> ANS["Cited Answer + Guardrails"]
  end`,
  },
  {
    id: "ml-training-pipeline",
    title: "ML Training & Evaluation Pipeline",
    category: "AI & Machine Learning",
    diagramType: "Flowchart",
    description: "Dataset preprocessing, train/val/test split, cross-validation, and model registry.",
    defaultCaption: "Supervised machine learning training, cross-validation, and evaluation workflow.",
    code: `flowchart LR
  RAW["Raw Dataset"] --> CLEAN["Cleaning & Imputation"]
  CLEAN --> FEAT["Feature Engineering & Scaling"]
  FEAT --> SPLIT{"Train / Val / Test Split"}
  SPLIT -->|"Train + Val"| CV["K-Fold Cross-Validation"]
  CV --> TRAIN["Model Training & Tuning"]
  SPLIT -->|"Holdout Test"| EVAL["Metrics (F1, ROC-AUC, RMSE)"]
  TRAIN --> EVAL
  EVAL --> REG["Model Artifact Registry"]`,
  },
  {
    id: "cnn-vision-pipeline",
    title: "Computer Vision / CNN Inference Flow",
    category: "AI & Machine Learning",
    diagramType: "Flowchart",
    description: "Image capture, preprocessing, CNN feature extraction, classification, and output.",
    defaultCaption: "Deep learning computer vision pipeline from image acquisition to classification.",
    code: `flowchart LR
  IMG["Camera / Input Image"] --> PRE["Resize, Normalize & Augment"]
  PRE --> BACK["CNN Backbone (ResNet / MobileNet)"]
  BACK --> POOL["Global Average Pooling"]
  POOL --> HEAD["Dense Classifier + Softmax"]
  HEAD --> OUT["Predicted Class + Confidence"]`,
  },
  {
    id: "federated-learning",
    title: "Federated Learning Architecture",
    category: "AI & Machine Learning",
    diagramType: "Flowchart",
    description: "Local client training with central FedAvg weight aggregation without sharing raw data.",
    defaultCaption: "Federated learning cycle aggregating local model updates without sharing raw data.",
    code: `flowchart TB
  AGG["Central Aggregation Server (FedAvg)"] -->|"Global Weights W(t)"| C1["Client Node 1 (Local Data)"]
  AGG -->|"Global Weights W(t)"| C2["Client Node 2 (Local Data)"]
  AGG -->|"Global Weights W(t)"| C3["Client Node 3 (Local Data)"]
  C1 -->|"Delta W1"| AGG
  C2 -->|"Delta W2"| AGG
  C3 -->|"Delta W3"| AGG`,
  },
  {
    id: "nlp-sentiment-pipeline",
    title: "NLP Text Classification Pipeline",
    category: "AI & Machine Learning",
    diagramType: "Flowchart",
    description: "Tokenization, transformer encoder, attention pooling, and multi-class prediction.",
    defaultCaption: "Transformer-based NLP pipeline for text classification and sentiment scoring.",
    code: `flowchart LR
  TXT["Raw User Text"] --> TOK["Tokenizer & Subword IDs"]
  TOK --> ENC["Transformer Encoder Layers"]
  ENC --> CLS["Pooled Representation"]
  CLS --> FC["Classification Head"]
  FC --> LAB["Label (Positive / Neutral / Negative)"]`,
  },

  // 4. UML & Database (8)
  {
    id: "erd-lms",
    title: "ER Diagram: E-Learning / LMS",
    category: "UML & Database",
    diagramType: "ER Diagram",
    description: "Normalized relational schema for users, courses, enrollments, and submissions.",
    defaultCaption: "Entity-Relationship Diagram (ERD) for the Learning Management System database.",
    code: `erDiagram
  USER ||--o{ ENROLLMENT : enrolls
  COURSE ||--o{ ENROLLMENT : contains
  USER ||--o{ COURSE : teaches
  COURSE ||--o{ ASSIGNMENT : includes
  ASSIGNMENT ||--o{ SUBMISSION : receives
  USER ||--o{ SUBMISSION : submits

  USER {
    uuid id PK
    string full_name
    string email UK
    string role
  }
  COURSE {
    uuid id PK
    string code UK
    string title
    uuid instructor_id FK
  }
  ENROLLMENT {
    uuid id PK
    uuid student_id FK
    uuid course_id FK
    datetime enrolled_at
  }
  ASSIGNMENT {
    uuid id PK
    uuid course_id FK
    string title
    datetime due_date
  }
  SUBMISSION {
    uuid id PK
    uuid assignment_id FK
    uuid student_id FK
    float grade
  }`,
  },
  {
    id: "erd-ecommerce",
    title: "ER Diagram: E-Commerce Orders",
    category: "UML & Database",
    diagramType: "ER Diagram",
    description: "Customer, order, line-item, product, and payment relational database schema.",
    defaultCaption: "Entity-Relationship Diagram covering customers, orders, products, and payments.",
    code: `erDiagram
  CUSTOMER ||--o{ ORDER : places
  ORDER ||--|{ ORDER_ITEM : contains
  PRODUCT ||--o{ ORDER_ITEM : referenced_in
  ORDER ||--|| PAYMENT : settles

  CUSTOMER {
    int customer_id PK
    string name
    string email UK
  }
  ORDER {
    int order_id PK
    int customer_id FK
    string status
    datetime created_at
  }
  ORDER_ITEM {
    int item_id PK
    int order_id FK
    int product_id FK
    int quantity
    decimal unit_price
  }
  PRODUCT {
    int product_id PK
    string sku UK
    string name
    decimal price
    int stock_qty
  }
  PAYMENT {
    int payment_id PK
    int order_id FK
    string method
    decimal amount
  }`,
  },
  {
    id: "sequence-jwt-auth",
    title: "Sequence Diagram: JWT Authentication",
    category: "UML & Database",
    diagramType: "Sequence",
    description: "Login request, bcrypt verification, JWT access/refresh tokens, and protected call.",
    defaultCaption: "UML Sequence Diagram detailing JWT authentication and authorized API access.",
    code: `sequenceDiagram
  autonumber
  actor User
  participant Client as React Client
  participant API as Auth Controller
  participant DB as User Database

  User->>Client: Enter email & password
  Client->>API: POST /api/auth/login
  API->>DB: Query user by email
  DB-->>API: User record (hashed password)
  API->>API: Verify password hash (bcrypt)
  alt Valid Credentials
    API-->>Client: 200 OK (Access JWT + Refresh Cookie)
    Client->>API: GET /api/protected (Authorization: Bearer JWT)
    API-->>Client: 200 OK (Requested Resource)
  else Invalid Credentials
    API-->>Client: 401 Unauthorized
  end`,
  },
  {
    id: "sequence-checkout",
    title: "Sequence Diagram: Payment Checkout",
    category: "UML & Database",
    diagramType: "Sequence",
    description: "Order creation, payment gateway webhook confirmation, and inventory deduction.",
    defaultCaption: "UML Sequence Diagram for transactional order placement and payment webhook.",
    code: `sequenceDiagram
  autonumber
  actor Buyer
  participant Web as Checkout UI
  participant OrderAPI as Order Service
  participant Stripe as Payment Gateway
  participant DB as Database

  Buyer->>Web: Click Pay Now
  Web->>OrderAPI: POST /orders (cart items)
  OrderAPI->>DB: Save Order (PENDING)
  OrderAPI->>Stripe: Create PaymentIntent
  Stripe-->>OrderAPI: clientSecret
  OrderAPI-->>Web: Return clientSecret
  Web->>Stripe: Confirm Card Payment
  Stripe-->>OrderAPI: Webhook (payment_intent.succeeded)
  OrderAPI->>DB: Update Order (PAID) & Decrement Stock`,
  },
  {
    id: "class-domain-model",
    title: "UML Class Diagram: Domain Model",
    category: "UML & Database",
    diagramType: "Class",
    description: "Object-oriented class hierarchy with inheritance, composition, and methods.",
    defaultCaption: "UML Class Diagram illustrating core domain entities and relationships.",
    code: `classDiagram
  class Account {
    +UUID id
    +String email
    +String role
    +authenticate() bool
  }
  class Student {
    +String studentNumber
    +submitWork() void
  }
  class Supervisor {
    +String department
    +reviewSubmission() void
  }
  class Project {
    +UUID id
    +String title
    +ProjectStatus status
    +updateStatus() void
  }
  Account <|-- Student
  Account <|-- Supervisor
  Student "1" --> "1" Project : owns
  Supervisor "1" --> "*" Project : supervises`,
  },
  {
    id: "state-order-lifecycle",
    title: "UML State Machine: Request Lifecycle",
    category: "UML & Database",
    diagramType: "State",
    description: "Finite state transitions with guard conditions from draft to completion.",
    defaultCaption: "UML State Machine Diagram modeling valid request lifecycle transitions.",
    code: `stateDiagram-v2
  [*] --> Draft
  Draft --> Submitted : Submit for Review
  Submitted --> UnderReview : Assign Reviewer
  UnderReview --> RevisionsNeeded : Request Changes
  RevisionsNeeded --> Submitted : Resubmit
  UnderReview --> Approved : Accept
  UnderReview --> Rejected : Decline
  Approved --> [*]
  Rejected --> [*]`,
  },
  {
    id: "activity-user-journey",
    title: "Activity Diagram: User Workflow",
    category: "UML & Database",
    diagramType: "Flowchart",
    description: "Decision branches, validation loops, and completion path for Chapter 3.",
    defaultCaption: "System activity diagram showing validation checks and user workflow branches.",
    code: `flowchart TD
  START(["Start"]) --> AUTH{"Authenticated?"}
  AUTH -- "No" --> LOGIN["Sign In / Register"]
  LOGIN --> AUTH
  AUTH -- "Yes" --> FORM["Fill Submission Form"]
  FORM --> VAL{"Inputs Valid?"}
  VAL -- "No" --> ERR["Display Validation Error"] --> FORM
  VAL -- "Yes" --> SAVE["Persist Record & Notify"]
  SAVE --> DONE(["End"])`,
  },
  {
    id: "use-case-roles",
    title: "UML Use Case Diagram (Stick Figures)",
    category: "UML & Database",
    diagramType: "Flowchart (ELK)",
    description: "Strict UML 2.5 use case diagram: primary actors on the left, secondary actors on the right, <<include>> and <<extend>>.",
    defaultCaption: "UML 2.5 Use Case diagram showing primary actors, external services, and system boundary.",
    code: `---
config:
  layout: elk
---
flowchart LR
  subgraph LEFT[" "]
    direction TB
    CUST@{ icon: "logos:uml-actor", label: "Customer", pos: "b", h: 56 }
    ADMIN@{ icon: "logos:uml-actor", label: "Administrator", pos: "b", h: 56 }
  end

  subgraph SYS["Online Shopping System"]
    direction TB
    UC1(["View Items"])
    UC2(["Make Purchase"])
    UC3(["Complete Checkout"])
    UC4(["Log In"])
    UC5(["Apply Discount Code"])
    UC6(["Manage Catalog"])
  end

  subgraph RIGHT[" "]
    direction TB
    AUTH@{ icon: "logos:uml-actor", label: "«service» Authentication", pos: "b", h: 56 }
    PAY@{ icon: "logos:uml-actor", label: "«service» Payment Gateway", pos: "b", h: 56 }
  end

  CUST --- UC1
  CUST --- UC2
  CUST --- UC4
  ADMIN --- UC4
  ADMIN --- UC6

  UC2 -.->|"«include»"| UC1
  UC2 -.->|"«include»"| UC3
  UC3 -.->|"«include»"| UC4
  UC5 -.->|"«extend»"| UC2

  UC1 --- AUTH
  UC3 --- AUTH
  UC4 --- AUTH
  UC3 --- PAY

  style LEFT fill:transparent,stroke:none
  style RIGHT fill:transparent,stroke:none
  style SYS fill:#ffffff,stroke:#1e293b,stroke-width:1.5px`,
  },

  // 5. Testing & Evaluation (3)
  {
    id: "cicd-testing-pipeline",
    title: "CI/CD & Automated Testing Pipeline",
    category: "Testing & Evaluation",
    diagramType: "Flowchart",
    description: "Git push, lint, unit/integration tests, container build, staging, and production.",
    defaultCaption: "Continuous Integration and Continuous Deployment (CI/CD) verification pipeline.",
    code: `flowchart LR
  PUSH["Git Push / Pull Request"] --> LINT["ESLint & TypeScript Check"]
  LINT --> UNIT["Unit Tests (Jest / JUnit)"]
  UNIT --> INT["Integration & API Tests"]
  INT --> BUILD["Docker / Vite Production Build"]
  BUILD -->|"Main Branch"| STG["Deploy to Staging / Preview"]
  STG --> E2E["Playwright E2E Smoke Check"]
  E2E --> PROD["Release to Production"]`,
  },
  {
    id: "experiment-benchmarking",
    title: "Experimental Evaluation Workflow",
    category: "Testing & Evaluation",
    diagramType: "Flowchart",
    description: "Controlled benchmarking workflow comparing baseline vs. proposed system.",
    defaultCaption: "Experimental evaluation setup comparing baseline and proposed approaches.",
    code: `flowchart TB
  DATA["Standardized Benchmark Dataset"] --> BASE["Baseline Method"]
  DATA --> PROP["Proposed System"]
  BASE --> MET["Measure Latency, Accuracy & Memory"]
  PROP --> MET
  MET --> STAT["Statistical Significance Testing"]
  STAT --> VIZ["Generate Comparison Charts & Tables"]`,
  },
  {
    id: "usability-testing-sus",
    title: "Usability & UAT Evaluation Flow",
    category: "Testing & Evaluation",
    diagramType: "Flowchart",
    description: "Task-based user acceptance testing combined with System Usability Scale (SUS) scoring.",
    defaultCaption: "User Acceptance Testing (UAT) and System Usability Scale (SUS) evaluation protocol.",
    code: `flowchart LR
  PART["Recruit Target Participants (n >= 15)"] --> BRIEF["Task Briefing & Consent"]
  BRIEF --> TASKS["Execute Core Benchmark Tasks"]
  TASKS --> OBS["Record Completion Time & Error Rate"]
  OBS --> SUS["Administer SUS Questionnaire"]
  SUS --> SCORE["Compute Mean SUS Score & Insights"]`,
  },
];
