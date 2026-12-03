<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Ziteenn Project Rules

- Follow `.agents/skills/ziteenn-change-control/SKILL.md` and `.agents/skills/ponytail/SKILL.md` on every task: implement only explicitly approved requirements with the smallest complete, maintainable change.
- Separate suggestions from implementation and wait for product owner approval before adding features, redesigning UI, refactoring unrelated code, or upgrading dependencies.
- Keep `main` as the production branch (`https://ziteenn.in`) and `staging` as the preview/testing branch (`https://state.ziteenn.in`). Never deploy to production, merge into `main`, push to `main`, force-push, or alter production DNS without explicit approval.
- Reference `docs/PROJECT-WORKFLOW.md` and `docs/AGENT-SKILLS.md` for workspace commands, deployment flows, and installed Antigravity skills.

