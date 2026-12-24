# OpenSpec Spec-as-Source Repository Template

A **technology-agnostic, zero-Python** GitHub repository template combining **OpenSpec** with a **Tessl-inspired Spec-as-Source** workflow:

- **Specifications (`openspec/specs/`) are the single source of truth.**
- **Humans edit specifications only** (`openspec/**`, docs, and config).
- **Coding agents exclusively generate and edit code and tests** (`src/**`, `tests/**`).
- **Enforcement & CI live in [`Platenic/openspec-guard`](https://github.com/Platenic/openspec-guard)** — installed as a standalone CLI and invoked via reusable GitHub Actions workflows, so repositories created from this template contain **zero vendored Python scripts**.

---

## Five-Layer Drift Defense

| Layer | Mechanism | What It Prevents |
| --- | --- | --- |
| 1. Authoring & IDE Guard | `AGENTS.md`, `openspec/config.yaml`, custom `spec-as-source` schema, `.vscode/settings.json` (`files.readonlyInclude`), `.gitattributes` (`linguist-generated=true`) | Accidental manual edits, unguided agents, noisy PR diffs hiding spec changes |
| 2. Local Fast-Feedback Hooks | Thin POSIX `.githooks/*` calling `openspec-guard` | Direct human edits to `src/`/`tests/` (requires `SPEC_AGENT`), partial staging, missing `Generated-By:` trailers, pushing unlocked/drifted code |
| 3. Deterministic Integrity Engine | `openspec-guard` CLI + `openspec/spec-lock.json` (zero pip runtime deps) | Hash drift, orphan files, missing/wrong `GENERATED FROM SPEC:` headers, invalid spec format, untraced `[REQ-XXX]` requirements, code edits without spec updates, unarchived changes |
| 4. CI Enforcement | `.github/workflows/spec-guard.yml` → reusable `Platenic/openspec-guard` workflow + `@fission-ai/openspec` strict CLI validation | Hook bypasses (`--no-verify`), cross-commit drift, schema regressions, failing test suites |
| 5. Optional Semantic Audit | `.github/workflows/spec-semantic-audit.yml` → reusable `Platenic/openspec-guard` workflow | Subtle semantic mismatches between spec intent and generated code/tests (runs automatically when `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, or `GEMINI_API_KEY` secret is set) |

---

## Quickstart

1. Click **Use this template** on GitHub to create your new repository, then clone it.
2. Install the [`openspec-guard`](https://pypi.org/project/openspec-guard/) CLI once per machine:
   ```bash
   pipx install openspec-guard
   # or
   uv tool install openspec-guard
   # or isolated venv + symlinks in ~/.local/bin (avoids PEP 668 conflicts)
   VENV="${XDG_DATA_HOME:-$HOME/.local/share}/openspec-guard/venv"
   python3 -m venv "$VENV"
   "$VENV/bin/pip" install --upgrade "openspec-guard>=1,<2"
   mkdir -p "$HOME/.local/bin"
   for bin in openspec-guard openspec-spec openspec-semantic-audit openspec-configure-ruleset; do
     ln -sf "$VENV/bin/$bin" "$HOME/.local/bin/$bin"
   done
   ```
   *(Alternative from GitHub: `pipx install "git+https://github.com/Platenic/openspec-guard.git@v1"`.)*
3. Enable local git hooks and scaffold/refresh Antigravity workspace slash commands:
   ```bash
   ./spec init
   ```
4. *(Optional)* Install the OpenSpec CLI locally for interactive proposal/archive commands and local strict CLI validation:
   ```bash
   npm install -g @fission-ai/openspec@latest
   ```
5. *(Optional)* Configure your tech stack by running `/spec-bootstrap <your tech stack>`, or edit [`openspec/config.yaml`](openspec/config.yaml) and set `test_command` in [`openspec/spec-policy.json`](openspec/spec-policy.json) (e.g., `"pytest"`, `"npm test"`, `"go test ./..."`, `"cargo test"`).
6. Verify everything passes out of the box:
   ```bash
   ./spec check
   ```

---

## Daily Workflow at a Glance

```bash
./spec new user-greeting                       # Human: branch + scaffold change
./spec propose                                 # Human: validate + commit spec proposal
./spec finish --agent claude-code              # Agent: archive + lock + verify + test + commit
./spec push                                    # Anyone: check + push branch with upstream
```

See [`docs/WORKFLOW.md`](docs/WORKFLOW.md) for the complete walkthrough, Rebuild Test guide, `/spec-audit`, `/spec-sync-template`, and troubleshooting.

---

## Recommended GitHub Repository Settings

After creating a repository from this template, enable a **Branch Ruleset** on `main` requiring:

1. Pull request before merging (with **Require review from Code Owners** if desired).
2. Status check **`Spec Guard / OpenSpec & Spec-as-Source Guard`** with **Require branches to be up to date before merging** enabled.
3. Automate or audit this ruleset with:
   ```bash
   openspec-configure-ruleset          # Create or update "Protect main"
   openspec-configure-ruleset --check  # Read-only compliance check
   ```

---

## License

MIT — see [LICENSE](LICENSE).
