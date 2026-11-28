# Project Guidelines for ThesisSketch

Follow these rules on every edit to keep the codebase, UI, and documentation clean, direct, and free of AI-generated tells.

## 1. Typography and Punctuation
- Never use em dashes (`U+2014`) or en dashes (`U+2013`) in UI copy, docs, comments, or commit messages. Use regular hyphens (`-`), colons, commas, or separate sentences.
- Stick to straight ASCII quotes in code and markdown.
- Avoid hype punctuation or excessive exclamation marks.

## 2. Copy and Wording (No AI Cliches)
- Never use buzzwords or filler adjectives: `curated`, `seamless`, `seamlessly`, `elevate`, `supercharge`, `razor-sharp`, `effortlessly`, `next-gen`, `studio-grade`, `delve`, `tapestry`, `leverage`, `empower`, `game-changer`, `unlock`, `robust`, `cutting-edge`, `streamline`, `intuitive`.
- Write plain, factual developer copy that states what a control or feature does.

## 3. UI and Visual Craft
- Keep the warm neutral paper and graphite palette:
  - Chrome and toolbars: `#F7F6F3`
  - Editor and panel surfaces: `#FAF9F7`
  - Canvas background: `#FFFFFF`
  - Hairline borders: `border-stone-200`
  - Primary CTA: `bg-stone-900 text-white`
- Never use purple, indigo, or pink gradients, glowing glassmorphism cards, neon drop shadows, or animated gradient borders.
- Never use AI or magic icons (`Sparkles`, `Wand`, `Wand2`, `Stars`, `Bot` as decorative flair) or emojis in UI buttons and headers. Use plain utilitarian Lucide icons (`Copy`, `Download`, `ListChecks`, `ScanSearch`, `Boxes`, `Plus`, `X`).
- Avoid bloated hero banners or marketing fluff inside the editor workspace.

## 4. Scope and Git Hygiene
- Keep the app general-purpose for thesis and engineering reports.
- Do not run `git commit` or `git push` unless explicitly requested.

## 5. Verification Before Finishing
- Run `npm run build` (`tsc -b && vite build`) and confirm it exits with code `0`.
- Visually inspect UI changes in a headless browser screenshot before reporting completion.
