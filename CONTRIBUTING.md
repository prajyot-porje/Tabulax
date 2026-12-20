# TabulaX development and releases

The [refresh roadmap](https://github.com/prajyot-porje/Tabulax/issues/1) orders one issue per pull request. Use Node 22 and the pnpm version in the root manifest to match CI.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm build
pnpm typecheck
pnpm test
pnpm dev
```

## Issue workflow

1. Codex checks the roadmap in order and verifies that the previous issue's PR is merged. If an issue PR is open, check its build and review status before starting more work.
2. Start Claude Code on an isolated worktree from the current remote default branch. Give it the selected issue, its acceptance criteria, and the intended test commands. Keep the scope to that issue and the existing GitHub owner account.
3. Codex reviews the diff and runs the build, typecheck and tests independently. For UI changes, verify the relevant workflow on the local server at desktop and mobile widths. Capture the key states and include the screenshots or a short walkthrough in the PR.
4. Open a draft PR with `Closes #<issue>` and the verification results. Once CI is green and the verification is complete, it can be marked ready for the maintainer to merge. A failed check sends the same issue back through the loop.

Claude Code needs an active subscription sign-in on the desktop runner. The Codex follow-up can use that local session and the existing GitHub CLI account. A cloud runner can instead use the official [Claude Code GitHub Action with subscription OAuth](https://code.claude.com/docs/en/github-actions). It requires a repository app installation and a repository secret from `claude setup-token`.

## Container delivery

```sh
docker build --tag tabulax-docs:check .
bash scripts/smoke-container.sh tabulax-docs:check
docker run --rm -p 3000:3000 tabulax-docs:check
```

GitHub Actions runs the workspace checks and container smoke test on pull requests. Successful pushes to `main` publish `ghcr.io/prajyot-porje/tabulax-docs:<full-commit-sha>`. Use the digest printed by the publish step to identify the exact image. The public entry point uses Vercel. [Issue #10](https://github.com/prajyot-porje/Tabulax/issues/10) tracks an opt-in Cloud Run staging deployment, including promotion and rollback.
