# ThesisSketch

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![React 18](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=000)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=fff)](https://www.typescriptlang.org/)
[![Mermaid.js](https://img.shields.io/badge/Mermaid-v11-FF3670?logo=mermaid&logoColor=fff)](https://mermaid.js.org/)
[![GitHub Pages](https://img.shields.io/badge/Live_Demo-GitHub_Pages-222222?logo=githubpages&logoColor=fff)](https://ockersz.github.io/ThesisSketch/)
[![Sponsor](https://img.shields.io/badge/Sponsor-Ockersz-ea4aaa?logo=githubsponsors&logoColor=fff)](https://github.com/sponsors/Ockersz)

A browser-based diagram editor for thesis and final-year project reports. Pick a starter template, edit the Mermaid syntax on the left, switch to an academic print theme, and copy a high-DPI PNG straight to your clipboard for Word, Google Docs, or LaTeX.

Everything runs locally in the browser with no account or backend required.

Live demo: https://ockersz.github.io/ThesisSketch/

---

## What It Does

- **33 starter templates**: Covers Proposal & Planning, System Architecture (including complex multi-tier VPC/subnet AWS/GCP/SaaS icon architectures), AI & Machine Learning, UML & Database Schemas, and Testing & Evaluation.
- **Complex ELK layout engine**: Uses `@mermaid-js/layout-elk` for deeply nested multi-tier architectures (AWS Cloud -> Region -> VPC -> Public/Private/DB Subnets -> ECS/RDS + External APIs) with orthogonal routing and switchable **Standard / Complex (ELK)** layout in the preview bar.
- **Diagram legend builder**: Click **Legend** in the preview bar to explain solid, dashed, dotted, or thick lines and color/dashed boxes (or auto-detect them from your diagram), baked directly into SVG and high-DPI PNG exports.
- **Bundled AWS, GCP, DevOps & SaaS icon pack**: Includes 122 offline SVG logos (AWS Route 53, ALB, VPC, EC2, ECS, EKS, Lambda, S3, RDS, Bedrock, Google Cloud, Azure, Terraform, Kubernetes, Docker, PostgreSQL, Redis, Jira, OpenAI, Claude, Stripe, Slack, plus textbook UML stick-figure Actor and Database icons) with a searchable **Icons** picker supporting both `flowchart` icon nodes (`@{ icon: "logos:..." }`) and `architecture-beta` services, plus 1-click Copy ID.
- **1-click AI Prompt**: Click **AI Prompt** in the header (or copy [`AI_PROMPT.md`](AI_PROMPT.md)) to give ChatGPT, Claude, or Gemini the exact ThesisSketch syntax rules, anti-overlap layout rules, and all 122 bundled icon IDs.
- **Direct clipboard PNG copy**: Click **Copy PNG** (`Ctrl/Cmd + Shift + C`) to copy a 200, 300, or 400 DPI PNG and paste it directly into Microsoft Word or Google Docs.
- **4 academic themes & font switching**: Includes **Academic Blue**, **IEEE Print** (black and white for bound reports), **Teal & Slate**, and **Viva Slides**, with Sans, Serif (Times New Roman), and Monospace fonts.
- **Vector SVG & LaTeX output**: Download clean `.svg` files or generate ready-to-paste `\begin{figure}` blocks with editable captions and labels.
- **Draggable split workspace**: Resize the editor and canvas panes by dragging the center divider, pan/zoom the diagram with `Ctrl/Cmd + Scroll`, and follow the 4-step first-visit walkthrough (skippable anytime).
- **Shareable URLs & local drafts**: Share editable diagrams via URL hash or save drafts in `localStorage` and import/export `.mmd` files.

---

## Screenshots

| Studio Workspace | Guided First-Visit Walkthrough |
| :---: | :---: |
| ![Studio Workspace](docs/screenshots/studio-main.png) | ![Guided Walkthrough](docs/screenshots/onboarding-tour.png) |

| 33 Starter Templates | Cloud Architecture (AWS / GCP / SaaS Icons) |
| :---: | :---: |
| ![Template Gallery](docs/screenshots/template-gallery.png) | ![Cloud Architecture](docs/screenshots/cloud-architecture.png) |

| 120+ Cloud & DevOps Icon Picker | IEEE Print Theme (ER Diagram) |
| :---: | :---: |
| ![Icon Picker](docs/screenshots/icon-picker.png) | ![IEEE Print Theme](docs/screenshots/ieee-print-theme.png) |

| LaTeX Figure Snippet Generator |
| :---: |
| ![LaTeX Export](docs/screenshots/latex-export.png) |

---

## Included Templates (33)

### Proposal & Planning (5)
- Research Methodology Flowchart
- PRISMA Literature Screening Flow
- 24-Week FYP Gantt Timeline
- Conceptual Research Framework
- Iterative Agile FYP Workflow

### System Architecture (12)
- AI Platform on AWS (Complex ELK)
- AWS HA Web Tier (Flowchart + Icons)
- AWS AI Platform (Cloud Icons)
- Cloud Native Stack (GCP & K8s Icons)
- DevOps & Team Delivery (SaaS Icons)
- 3-Tier Web Application Architecture
- Microservices & API Gateway
- IoT Edge-to-Cloud Architecture (ESP32)
- Clean / Hexagonal Architecture
- Cloud Deployment Topology (AWS)
- Event-Driven Architecture (Pub/Sub)
- Real-Time WebSocket Sync Flow

### AI & Machine Learning (5)
- RAG & LLM Agent Pipeline
- ML Training & Evaluation Pipeline
- Computer Vision / CNN Inference Flow
- Federated Learning Architecture
- NLP Text Classification Pipeline

### UML & Database (8)
- ER Diagram: E-Learning / LMS
- ER Diagram: E-Commerce Orders
- Sequence Diagram: JWT Authentication
- Sequence Diagram: Payment Checkout
- UML Class Diagram: Domain Model
- UML State Machine: Request Lifecycle
- Activity Diagram: User Workflow
- UML Use Case Diagram (Stick Figures)

### Testing & Evaluation (3)
- CI/CD & Automated Testing Pipeline
- Experimental Evaluation Workflow
- Usability & UAT Evaluation Flow

---

## Generate Diagrams with Any AI

You can use ChatGPT, Claude, or Gemini to draft diagrams without broken Mermaid syntax or invented icon names:

1. Click **AI Prompt** in the ThesisSketch top bar (or copy the prompt from [`AI_PROMPT.md`](AI_PROMPT.md)).
2. Optionally type what you want (for example, *"AWS architecture with CloudFront, ECS Fargate, RDS Postgres, and OpenAI"*) and click the **Copy** icon.
3. Paste the prompt into your AI assistant, then paste its Mermaid output back into the ThesisSketch editor.

---

## Running Locally

```bash
git clone https://github.com/Ockersz/ThesisSketch.git
cd ThesisSketch
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

To create a production build:

```bash
npm run build
```

---

## Deploying to GitHub Pages

This repository includes a GitHub Actions workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Push the repository to GitHub (`main` branch).
2. Open **Settings -> Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` builds and deploys the app to `https://<username>.github.io/ThesisSketch/`.

---

## Support the Project

If ThesisSketch saved you time formatting diagrams for your report or presentation, consider starring the repository on GitHub so other students can find it too.

---

## License

This project is licensed under the **MIT License**. See [LICENSE](LICENSE) for details.
