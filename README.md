# ThesisSketch

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![React 18](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=000)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=fff)](https://www.typescriptlang.org/)
[![Mermaid.js](https://img.shields.io/badge/Mermaid-v11-FF3670?logo=mermaid&logoColor=fff)](https://mermaid.js.org/)
[![GitHub Pages](https://img.shields.io/badge/Live_Demo-GitHub_Pages-222222?logo=githubpages&logoColor=fff)](https://ockersz.github.io/ThesisSketch/)
[![Sponsor](https://img.shields.io/badge/Sponsor-Ockersz-ea4aaa?logo=githubsponsors&logoColor=fff)](https://github.com/sponsors/Ockersz)

**A free, zero-signup browser studio for academic, research, and final-year project (FYP) diagrams.**

Stop fighting paywalls or manually aligning boxes in PowerPoint for your thesis chapters. Pick from **28+ curated academic templates**, style them with **IEEE Print** or presentation themes, and export razor-sharp **300-DPI PNG**, **Vector SVG**, or ready-to-paste **LaTeX `\begin{figure}`** snippets in one click.

> **Live App:** https://ockersz.github.io/ThesisSketch/ *(works 100% client-side — no account or backend required)*

---

## Highlights

- **28 Curated Academic Templates**: Covers Proposal & Planning, System & Cloud Architecture, AI/ML Pipelines, UML & Database Schemas, and Testing & Evaluation.
- **4 Thesis-Ready Color Themes**:
  - **Academic Blue** — crisp navy & sky-blue for digital dissertations
  - **IEEE Print** — high-contrast monochrome for bound theses & two-column papers
  - **Modern Slate** — clean teal & slate for technical portfolios & READMEs
  - **Viva Slides** — projector-friendly indigo palette for defense presentations
- **Publication-Grade Exports**:
  - **PNG (200 / 300 / 400 DPI)** with White or Transparent background for MS Word & Google Docs
  - **Vector SVG** for infinite-resolution scaling in LaTeX, Inkscape, or PowerPoint
  - **LaTeX Figure Generator** (`\begin{figure}[htbp]` with editable caption & `\label`)
  - **Mermaid Source (`.mmd`)** import & export
- **Shareable URLs & Local Auto-Save**: Share editable diagrams with teammates or supervisors via URL hash, and save multiple drafts locally in your browser.
- **Interactive Canvas**: Drag to pan, zoom in/out, toggle dot-grid, and switch between Sans, Serif (*Times New Roman*), and Monospace fonts.

---

## Live UI Showcase

| Studio Workspace (Academic Blue) | 28-Template Academic Gallery |
| :---: | :---: |
| ![Studio Workspace](docs/screenshots/studio-main.png) | ![Template Gallery](docs/screenshots/template-gallery.png) |

| IEEE Print Monochrome Theme (ERD) | One-Click LaTeX Figure Generator |
| :---: | :---: |
| ![IEEE Print Theme](docs/screenshots/ieee-print-theme.png) | ![LaTeX Export](docs/screenshots/latex-export.png) |

---

## Included Templates (28)

### Proposal & Planning (5)
- Research Methodology Flowchart
- PRISMA Literature Screening Flow
- 24-Week FYP Gantt Timeline
- Conceptual Research Framework
- Iterative Agile FYP Workflow

### System Architecture (7)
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
- ER Diagram — E-Learning / LMS
- ER Diagram — E-Commerce Orders
- Sequence Diagram — JWT Authentication
- Sequence Diagram — Payment Checkout
- UML Class Diagram — Domain Model
- UML State Machine — Request Lifecycle
- Activity Diagram — User Workflow
- Role & Use-Case Matrix

### Testing & Evaluation (3)
- CI/CD & Automated Testing Pipeline
- Experimental Evaluation Workflow
- Usability & UAT Evaluation Flow

---

## Running Locally

```bash
git clone https://github.com/Ockersz/ThesisSketch.git
cd ThesisSketch
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

To build for production:

```bash
npm run build
```

---

## Deploying to GitHub Pages

This repository includes a ready-to-use GitHub Actions workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Push the repository to GitHub (`main` branch).
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` automatically builds and deploys the studio to `https://<username>.github.io/ThesisSketch/`.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Tailwind CSS, Lucide Icons
- **Diagram Engine:** Mermaid.js v11 (pure-SVG `htmlLabels: false` rendering for clean client-side PNG rasterization)
- **Build & Hosting:** Vite 5 + GitHub Actions / GitHub Pages

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
