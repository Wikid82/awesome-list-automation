# Awesome List Automation

Battle-tested starter kit for running a **conflict-free curated awesome list** with
[Zensical](https://zensical.org/), GitHub Actions, and AI coding agents.

Every contributor PR touches **one file** (`docs/<category>/<slug>.md`). On merge to `main`,
automation validates, regenerates `README.md`, category indexes, and site navigation, flips
matching `ROADMAP.md` checkboxes to `[x]`, opens/updates a single rolling PR with auto-merge,
and deploys the live GitHub Pages site — canceling stale runs when multiple PRs merge
back-to-back.

## See it in action

Built for and running live on **Awesome Notification Services**:

- [Live site](https://wikid82.github.io/awesome-notification-services/)
- [Source repository](https://github.com/Wikid82/awesome-notification-services)

## How it works

```mermaid
flowchart LR
  PR["Contributor PR\n(1 file in docs/)"] --> CI["CI\n(lint, validate, links, build)"]
  CI --> Merge["Merge to main"]
  Merge --> Pages["pages.yml\n(generate + build + deploy)"]
  Merge --> Sync["sync-indexes.yml\n(generate + ROADMAP [x])"]
  Sync --> SyncPR["Rolling PR\nchore/sync-indexes"]
  SyncPR -->|"SYNC_TOKEN triggers CI"| AutoMerge["Auto-merge to main"]
```

## Setup checklist

1. **Copy the kit** into your repo (or use it as a template) and customize:
   - `zensical.toml` (`site_name`, `site_url`, `repo_url`, `repo_name`)
   - `lychee.toml` (exclude your own Pages URL until first deploy)
   - `.github/workflows/auto-assign.yml` (`MAINTAINER`)
   - `scripts/validate.py` (`REQUIRED`, `HOSTING`, `SECTIONS`)
   - Replace `docs/example-category/` with your own categories.
2. **Create a fine-grained PAT** named `SYNC_TOKEN` scoped to your repo with:
   - **Contents:** Read and write
   - **Pull requests:** Read and write
   Add it under **Settings → Secrets and variables → Actions → Repository secrets**.
3. **Enable auto-merge** under **Settings → General → Pull Requests → Allow auto-merge**.
4. **If using `auto-assign.yml` on a public repo:** add an Actions Policy under
   **Settings → Actions → Policies** targeting **`.github/workflows/auto-assign.yml`**
   *(leading dot required!)* and allow `pull_request_target` under **Restrict events**.
5. **Enable GitHub Pages** with source **GitHub Actions**.

## Hard-won gotchas this kit solves

- **Generated-file merge conflicts:** Never make contributor PRs edit `README.md`,
  `docs/*/index.md`, `zensical.toml`, or `ROADMAP.md`. Regenerate them in CI on merge via a
  single rolling `chore/sync-indexes` PR.
- **`GITHUB_TOKEN` suppresses CI on bot PRs:** A PR opened with `GITHUB_TOKEN` won't trigger
  `pull_request` workflows, so required status checks never start. Use a fine-grained PAT
  (`SYNC_TOKEN`) so CI runs and auto-merge completes.
- **Branch rulesets block direct bot pushes (`GH013`):** Pushing straight to a protected
  `main` fails with `GH013`. Opening a rolling PR (`chore/sync-indexes`) with
  `gh pr merge --auto --merge` keeps rulesets strict. *(Note: if your ruleset enforces
  `require_code_owner_review: true` matching `*` or `/zensical.toml`, automated PRs will
  still wait for approval unless loosened or bypassed.)*
- **Rapid back-to-back merges:** Use `cancel-in-progress: true` on `sync-indexes` and on
  Pages `build` (`pages-build`), while keeping `cancel-in-progress: false` on Pages `deploy`
  (`pages-deploy`) so an active deployment isn't interrupted mid-swap.
- **`pull_request_target` fails with `startup_failure` (no logs):** GitHub restricts
  `pull_request_target` on public repos by default, creating 0 jobs. Fix it with an Actions
  Policy matching `.github/workflows/auto-assign.yml` (with the leading dot!) and note that
  `gh pr edit --add-assignee` requires **both** `pull-requests: write` and `issues: write`.
- **Self-trigger loops in `sync-indexes`:** Exclude `!docs/*/index.md` from `paths:` so the
  index sync PR doesn't trigger a redundant no-op run after merging.

## What's included

| Path | Purpose |
| --- | --- |
| `scripts/common.py` | Shared frontmatter and directory helpers |
| `scripts/validate.py` | Strict frontmatter, slug, URL, `hosting` rule, and section validator |
| `scripts/generate_readme.py` | Generates `README.md`, category indexes, Zensical nav, and auto-checks `ROADMAP.md` |
| `.github/workflows/ci.yml` | Markdown lint, validation, live link check (`lychee`), and strict Zensical build |
| `.github/workflows/pages.yml` | Generates indexes + builds (canceling stale builds) + deploys GitHub Pages |
| `.github/workflows/sync-indexes.yml` | Rolling `chore/sync-indexes` PR with auto-merge and `!docs/*/index.md` guard |
| `.github/workflows/auto-assign.yml` | Safe `pull_request_target` maintainer auto-assign with `issues: write` |
| `.github/PULL_REQUEST_TEMPLATE.md` | Contributor PR template reminding submitters to leave generated files alone |
| `lefthook.yml` | Optional pre-commit hook running `validate.py` and `markdownlint-cli2` |
| `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, `.cursor/rules/list-entries.mdc` | Multi-agent instructions using `AGENTS.md` as the single source of truth |
| `overrides/main.html`, `docs/stylesheets/extra.css`, `docs/javascripts/directory.js` | Reusable Zensical theme with `<title>` dedup, collapsible categories, cards, 5-tier badges, and client-side filtering |

## Live example index

<!-- entries:start -->
### [Example Category](docs/example-category/index.md)

- [Example Entry](docs/example-category/example-entry.md) - Sample entry showing the validated YAML frontmatter and section structure.
<!-- entries:end -->
