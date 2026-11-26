#!/usr/bin/env bash
set -euo pipefail

# Assemble a Pages artifact. Publication remains a separate, explicit operation.
repo_root="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
source_dir="$repo_root/space-portfolio-src"
cd "$source_dir"
npm run build
npm test
touch out/.nojekyll
printf 'GitHub Pages artifact ready at %s/out\n' "$source_dir"
