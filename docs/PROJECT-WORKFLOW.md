# Ziteenn Landing Page — Project Workflow

## 1. Repository

- **GitHub repository:** `https://github.com/ziteenn/my-landing-page.git`
- **Web URL:** `https://github.com/ziteenn/my-landing-page`

## 2. Local Workspace Path

- **Required workspace:** `C:\Users\omen\Downloads\Rebuild`

## 3. Existing Tech Stack

Verified against installed packages (`package.json` and `package-lock.json`):

- **Framework:** Next.js `16.3.6` (App Router, Webpack production build)
- **UI Library:** React `19.2.8` & React DOM `19.2.8`
- **Graphics / Shader Background:** `ogl` `1.0.11` (used by `components/Grainient.jsx`)
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/postcss` `^4`)
- **Language:** TypeScript `5.9.3`
- **Linting:** ESLint `9.39.5` with `eslint-config-next` `16.3.6`

## 4. Required Tool Versions

- **Node.js:** `22.20` or later required by the Antigravity Skills CLI (`npx skills`). Verified local version: `v24.22.1`.
- **npm:** Verified local version: `11.19.1`.
- **Git:** Verified local version: `2.56.0.windows.2`.

> **Windows PowerShell note:** If PowerShell execution policy blocks `.ps1` shims (`npm.ps1`, `npx.ps1`), run `npm.cmd` and `npx.cmd` instead of `npm` and `npx`.

## 5. Installation

Install exact locked dependencies from `package-lock.json`:

```powershell
npm.cmd ci
```

Do not modify dependency versions without explicit product owner approval.

## 6. Local Development

Start the Next.js development server:

```powershell
npm.cmd run dev
```

- **Local URL:** `http://localhost:3000`

## 7. Lint Check

Run ESLint (`eslint`):

```powershell
npm.cmd run lint
```

## 8. Production Build Check

Run the production build (`next build --webpack`):

```powershell
npm.cmd run build
```

## 9. Git Branch Strategy

- **`main`:** Production branch. Serves `https://ziteenn.in`. Never push directly to `main`, merge into `main`, or force-push without explicit approval.
- **`staging`:** Pre-production testing branch. Serves `https://state.ziteenn.in` via Vercel Preview deployments.

## 10. Staging Deployment Flow

1. Develop and verify changes locally on `staging` (`http://localhost:3000`, `npm.cmd run lint`, `npm.cmd run build`).
2. Inspect `git status` and `git diff` to ensure only authorized files are staged.
3. Commit and push to `origin/staging`:
   ```powershell
   git push origin staging
   ```
4. Vercel automatically builds a Preview deployment for `staging`.
5. Review the staging deployment at `https://state.ziteenn.in`.

## 11. Production Deployment Flow

1. Verify all changes on `staging` (`https://state.ziteenn.in`).
2. Obtain **explicit product owner approval** to release to production.
3. Merge `staging` into `main` (without force-pushing) and push `main` to trigger Vercel Production deployment.
4. Verify `https://ziteenn.in` updates cleanly.

## 12. Vercel Domain Assignment

Configured in the single existing Vercel project linked to `ziteenn/my-landing-page` (never create duplicate projects):

- **Production domain:** `ziteenn.in` → Production environment (`main` branch)
- **Staging domain:** `state.ziteenn.in` → Preview environment assigned to Git branch `staging`
- Keep existing Vercel deployment protection settings intact unless explicitly instructed otherwise.

Reference: https://vercel.com/docs/domains/working-with-domains/assign-domain-to-a-git-branch

## 13. Cloudflare DNS Configuration

`ziteenn.in` DNS is managed in Cloudflare. For staging (`state.ziteenn.in`), add only the record matching the exact target shown by Vercel:

- **Type:** `CNAME`
- **Name:** `state`
- **Target:** Exact CNAME target displayed in Vercel's Domain settings for `state.ziteenn.in`
- **TTL:** `Auto`
- **Proxy status:** `DNS Only` (grey cloud — do not enable Cloudflare proxy)

Safety boundaries:
- Do not modify root `ziteenn.in`, `www`, `MX`, or unrelated `TXT` records.
- Do not change Cloudflare nameservers or delete existing records.

Reference: https://vercel.com/kb/guide/can-i-use-a-proxy-on-top-of-my-vercel-deployment

## 14. Environment Variable Rules

- **Current state:** Codebase inspection (`app/`, `components/`, `hooks/`, `lib/`, `next.config.ts`) confirms **no environment variables** (`process.env` / `NEXT_PUBLIC_*`) are currently used. No `.env*` files are present or needed.
- **If variables are added in the future:**
  - Store local secrets in `.env.local` (already ignored via `.env*` in `.gitignore`).
  - Never commit `.env.local`, tokens, passwords, or API keys to Git.
  - Use `.env.example` for non-secret variable names only if needed.
  - Scope variables appropriately across Vercel Development, Preview, and Production environments.

## 15. Rollback & Recovery Precautions

- Preserve Git history; never run `git reset --hard`, `git clean -fd`, `git push --force`, or `git checkout -- .` without explicit authorization.
- Never discard or overwrite uncommitted local work.
- For a bad change on `staging`, use a forward fix or `git revert <commit>` on `staging`.
- For an approved production rollback, either promote/redeploy the last known-good production deployment in Vercel or revert on `main` via an approved commit.
