# GitHub Copilot Instructions

Follow [AGENTS.md](../AGENTS.md) as the single source of truth for this repository.

- Add entries as a single `docs/<category>/<slug>.md` file using the required YAML frontmatter (`hosting` enum or `[type, library]`, `description` < 100 chars ending with a period, verified `https://` URLs) and neutral tone.
- Do not edit `README.md`, `docs/*/index.md`, `zensical.toml`, or `ROADMAP.md` in entry PRs — CI updates them automatically on merge to `main`.
- Run `python scripts/validate.py`, `npx --yes markdownlint-cli2@0.18.1`, and `zensical build --clean --strict` before opening a PR.
