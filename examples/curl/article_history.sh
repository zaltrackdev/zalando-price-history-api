#!/usr/bin/env bash
# Price History of Any Article – cURL example
# Usage: ZALTRACK_API_KEY=your-key bash article_history.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://www.zaltrack.dev/api/v1/history" \
  -H "Authorization: Bearer ${ZALTRACK_API_KEY}" \
  --data-urlencode article_id=NI112N022-A11 \
  --data-urlencode marketplace=de \
  --data-urlencode days=90
