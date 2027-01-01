# Agent Instructions

Guidelines for AI coding agents contributing to this curated awesome list (built with
Zensical). Follow `CONTRIBUTING.md` for full contributor rules.

## Repository layout

- `docs/<category>/<slug>.md` - one Markdown file per entry (lowercase hyphenated slug).
- Valid categories: list only your repository's existing folders under `docs/`.
- `scripts/validate.py` - validates frontmatter and required sections on every entry page.
- `scripts/generate_readme.py` - regenerates `README.md`, `docs/*/index.md`, `zensical.toml`
  nav, and auto-checks matching `[ ]` entries in `ROADMAP.md`.
- `overrides/main.html`, `docs/stylesheets/extra.css`, `docs/javascripts/directory.js` -
  Zensical theme, category cards, badges, and client-side directory filtering.

## Adding or editing an entry

1. Place one file at `docs/<category>/<slug>.md` matching `^[a-z0-9]+(-[a-z0-9]+)*\.md$`.
2. Include all required YAML frontmatter fields:

   ```yaml
   title: "Entry Name"
   description: "One-sentence neutral summary under 100 characters."
   url: "https://example.com/"
   docs_url: "https://example.com/docs"
   hosting: hosted # self-hosted | hybrid | hosted | library | protocol (or [type, library])
   auth: "API Token"
   license: "Proprietary" # SPDX identifier or Proprietary
   tags:
     - example
     - http-api
   ```

3. Enforce these rules strictly:
   - `description`: under 100 characters and must end with a period.
   - `url` and `docs_url`: verified official `https://` URLs (never guess URLs).
   - `hosting`: one of `self-hosted`, `hybrid`, `hosted`, `library`, `protocol`. A two-item
     list of distinct values is allowed **only** when one value is `library` (for example,
     `[self-hosted, library]`). Keep hybrid entries as plain `hybrid` — the UI already
     includes them under `Self-hosted` and `Hosted` filters.
   - Required body sections: `## Key features`, `## Authentication and integration`, `## Links`.
   - Neutral, factual tone with no marketing adjectives ("best", "leading", "powerful", etc.).
   - No raw HTML in Markdown (`.markdownlint.json` MD033 only allows `<br>`).

## Do not edit in PRs

- Blocks between `<!-- entries:start -->` and `<!-- entries:end -->` in `README.md` and
  `docs/<category>/index.md`.
- The `# nav:start` ... `# nav:end` block in `zensical.toml`.
- `ROADMAP.md` checkboxes — GitHub Actions (`sync-indexes.yml`) auto-checks them on merge.

Keep entry PRs strictly to **one file** (`docs/<category>/<slug>.md`).

## Required checks before finishing

```sh
python scripts/validate.py
npx --yes markdownlint-cli2@0.18.1
zensical build --clean --strict
```

## Pull requests

- Fill out `.github/PULL_REQUEST_TEMPLATE.md` and disclose any maintainer affiliation.
- Keep `navigation.sections` disabled in `zensical.toml` so sidebar categories stay collapsible.
