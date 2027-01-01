# Contributing

Entries should be neutral, factual, and added as a **single file** under `docs/<category>/<slug>.md`.

## Adding an entry

1. Create `docs/<category>/<slug>.md` (lowercase hyphenated slug).
2. Fill out the required YAML frontmatter (`title`, `description`, `url`, `docs_url`,
   `hosting`, `auth`, `license`, `tags`) and the three required sections:
   `## Key features`, `## Authentication and integration`, and `## Links`.
3. Do **not** edit `README.md`, `docs/*/index.md`, `zensical.toml`, or `ROADMAP.md` — GitHub
   Actions updates them automatically after your PR merges to `main`.
4. Validate locally:

   ```sh
   pip install -r requirements.txt
   python scripts/validate.py
   npx --yes markdownlint-cli2@0.18.1
   zensical build --clean --strict
   ```

5. Open a pull request and complete `.github/PULL_REQUEST_TEMPLATE.md`.

## `hosting` values

- Single value: `self-hosted`, `hybrid`, `hosted`, `library`, or `protocol`.
- Two-item list: allowed **only** when one item is `library` (for example,
  `[self-hosted, library]`).
- Keep hybrid entries as plain `hybrid` — the directory UI already shows them under both
  `Self-hosted` and `Hosted` filters.
