#!/usr/bin/env bash
set -euo pipefail
if [[ $# -eq 0 ]]; then set -- app/skripte/wiewers/index.js; fi
reference="$(realpath "${1:?Provide the upstream repository or source file}")"
if [[ -d "$reference" && -z "${SUBJECT_CATEGORIES_JS:-}" && -f "$reference/../sadrzaj/lib/data/subjectCategories.js" ]]; then
  export SUBJECT_CATEGORIES_JS="$(realpath "$reference/../sadrzaj/lib/data/subjectCategories.js")"
fi
if [[ -d "$reference" ]]; then reference="$reference/app/skripte/wiewers/index.js"; fi
cd "$(dirname "${BASH_SOURCE[0]}")"
node check.mjs "$reference"
