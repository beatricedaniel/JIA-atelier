#!/usr/bin/env bash
# Rattache les 7 issues MVP au board GitHub Projects #4.
# Pré-requis : scope `project` sur le token gh.
#   gh auth refresh -s project
set -euo pipefail

OWNER=beatricedaniel
REPO=beatricedaniel/JIA-atelier
PROJECT=4

for n in 1 2 3 4 5 6 7; do
  echo "→ Ajout de l'issue #$n au board #$PROJECT…"
  gh project item-add "$PROJECT" --owner "$OWNER" \
    --url "https://github.com/$REPO/issues/$n"
done

echo "✅ Les 7 issues sont rattachées au board."
