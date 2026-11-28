# Contributing to ThesisSketch

Contributions are welcome, especially new academic or engineering starter templates and bug fixes.

## Running Locally

```bash
npm install
npm run dev
```

Before opening a pull request, verify the TypeScript and production Vite build pass:

```bash
npm run build
```

## Adding a Starter Template

1. Open `src/data/templates.ts`.
2. Add a new `DiagramTemplate` object in the matching category (`Proposal & Planning`, `System Architecture`, `AI & Machine Learning`, `UML & Database`, or `Testing & Evaluation`).
3. Test your Mermaid syntax in the local dev server across both **Academic Blue** and **IEEE Print** themes.
4. Keep UI copy, comments, and docs aligned with [AGENTS.md](AGENTS.md).
