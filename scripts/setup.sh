#!/usr/bin/env sh
set -eu

REPO_ROOT="$(git rev-parse --show-toplevel)"
cd "$REPO_ROOT"

if ! command -v openspec-guard >/dev/null 2>&1; then
  echo "ERROR: 'openspec-guard' CLI is required on PATH." >&2
  echo "Install with:" >&2
  echo '  pipx install openspec-guard' >&2
  echo '  # or isolated venv:' >&2
  echo '  VENV="${XDG_DATA_HOME:-$HOME/.local/share}/openspec-guard/venv"' >&2
  echo '  python3 -m venv "$VENV" && "$VENV/bin/pip" install --upgrade "openspec-guard>=1,<2"' >&2
  echo '  mkdir -p "$HOME/.local/bin" && for b in openspec-guard openspec-spec openspec-semantic-audit openspec-configure-ruleset; do ln -sf "$VENV/bin/$b" "$HOME/.local/bin/$b"; done' >&2
  exit 1
fi

chmod +x spec .githooks/* scripts/*.sh 2>/dev/null || true
git config core.hooksPath .githooks
echo "Configured git core.hooksPath=.githooks"

if command -v openspec >/dev/null 2>&1; then
  echo "Found OpenSpec CLI: $(openspec --version 2>/dev/null || echo installed)"
else
  echo "Note: Optional OpenSpec CLI not installed locally (CI will run it via npx)."
  echo "      Install locally with: npm install -g @fission-ai/openspec@latest"
fi

CONFIGURE_RULESET=0
if [ "${1:-}" = "--configure-github-ruleset" ]; then
  CONFIGURE_RULESET=1
  shift
fi

echo ""
openspec-guard --root "$REPO_ROOT" status

if [ "$CONFIGURE_RULESET" -eq 1 ]; then
  echo ""
  openspec-configure-ruleset "$@"
fi
