# Ziteenn Project Agent Skills

Project-level agent skills installed in `.agents/skills/` for Google Antigravity.

> **Note:** On Windows PowerShell where execution policy restricts `.ps1` scripts, invoke npm/npx via `npm.cmd` and `npx.cmd`.

## Installed Third-Party Skills

### 1. Ponytail (`ponytail`)

- **Source repository:** `https://github.com/DietrichGebert/ponytail`
- **Purpose:** Lazy Senior Developer Mode — favors the smallest complete, maintainable change without over-engineering, unnecessary abstractions, or extra dependencies, while preserving required testing, security, and error handling. Default level: `full`.
- **Installation command:**
  ```powershell
  npx.cmd skills add DietrichGebert/ponytail --skill ponytail -a antigravity -y
  ```
- **Installed path:** `.agents/skills/ponytail/SKILL.md`
- **When to use:** Every coding, refactoring, review, and dependency decision in this repository.

### 2. Vercel React Best Practices (`vercel-react-best-practices`)

- **Source repository:** `https://github.com/vercel-labs/agent-skills` (registered in that repository as `vercel-react-best-practices`, rather than `react-best-practices`)
- **Purpose:** Performance and architecture guidelines for React and Next.js applications (async waterfalls, bundle size, server/client boundaries, re-render optimization, SVG/DOM rendering performance).
- **Installation command:**
  ```powershell
  npx.cmd skills add vercel-labs/agent-skills --skill vercel-react-best-practices -a antigravity -y
  ```
- **Installed path:** `.agents/skills/vercel-react-best-practices/SKILL.md` (with expanded reference in `AGENTS.md` and `rules/`)
- **When to use:** When inspecting, implementing, or reviewing Next.js/React components, client hooks, asset rendering, or bundle impact.

### 3. Web Design Guidelines (`web-design-guidelines`)

- **Source repository:** `https://github.com/vercel-labs/agent-skills`
- **Purpose:** Compliance checklist for accessibility, keyboard navigation, focus-visible states, responsive layout, reduced motion, contrast, image sizing, and UX correctness.
- **Installation command:**
  ```powershell
  npx.cmd skills add vercel-labs/agent-skills --skill web-design-guidelines -a antigravity -y
  ```
- **Installed path:** `.agents/skills/web-design-guidelines/SKILL.md` (with bundled rules in `references/command.md`)
- **When to use:** When auditing or verifying UI changes (including desktop/mobile layout, focus rings, `aria-label`s, and `prefers-reduced-motion`).

### 4. Frontend Design (`frontend-design`)

- **Source repository:** `https://github.com/anthropics/skills`
- **Purpose:** Creative UI direction, typography, palette, and layout craft for intentional visual design.
- **Installation command:**
  ```powershell
  npx.cmd skills add anthropics/skills --skill frontend-design -a antigravity -y
  ```
- **Installed path:** `.agents/skills/frontend-design/SKILL.md`
- **When to use:** **Only** when the product owner explicitly requests a UI redesign, new visual components, layout changes, or typography changes. Never use it as authorization for unrequested redesigns.

### 5. Deploy to Vercel (`deploy-to-vercel`)

- **Source repository:** `https://github.com/vercel-labs/agent-skills`
- **Purpose:** Procedures for inspecting Vercel project linkage, Git-integrated preview deployments, and deployment verification.
- **Installation command:**
  ```powershell
  npx.cmd skills add vercel-labs/agent-skills --skill deploy-to-vercel -a antigravity -y
  ```
- **Installed path:** `.agents/skills/deploy-to-vercel/SKILL.md`
- **When to use:** Vercel project inspection, preview/staging verification, and production deployment **only** after explicit product owner approval.

---

## Custom Project Skill (Not Third-Party)

### 6. Ziteenn Change Control (`ziteenn-change-control`)

- **Source:** Custom project-specific skill authored directly in this repository (not installed from an external repository).
- **Purpose:** Enforces the product owner's working agreement — strict scope control, separation of suggestions from implementation, minimal diffs, preservation of working code, and Git/DNS/production deployment guardrails.
- **Installation command:** Created manually at `.agents/skills/ziteenn-change-control/SKILL.md` (no external CLI install).
- **Installed path:** `.agents/skills/ziteenn-change-control/SKILL.md`
- **When to use:** Mandatory on every task in the Ziteenn repository before inspecting, editing, committing, pushing, or configuring deployments.

---

## Verification

Verified discovery with:

```powershell
npx.cmd skills list
```

All six project skills (`deploy-to-vercel`, `frontend-design`, `ponytail`, `vercel-react-best-practices`, `web-design-guidelines`, and `ziteenn-change-control`) are listed under `~\Downloads\Rebuild\.agents\skills\`.
