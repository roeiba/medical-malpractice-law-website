#!/usr/bin/env bash
set -euo pipefail
INDEXNOW_KEY="7c9095d28605b08d76672fa64641cfed"
HOST="medmal-law-israel.co.il"
SITEMAP="build/sitemap.xml"
ENGINES=("www.bing.com" "yandex.com" "search.seznam.cz")

URLS=$(grep -oE '<loc>[^<]+</loc>' "$SITEMAP" | sed 's|<[^>]*>||g')
URL_COUNT=$(printf '%s\n' "$URLS" | sed '/^$/d' | wc -l | tr -d ' ')
echo "📊 Found $URL_COUNT URLs"

URL_JSON=$(printf '%s\n' "$URLS" | jq -R -s 'split("\n") | map(select(length > 0))')
PAYLOAD=$(jq -n --arg host "$HOST" --arg key "$INDEXNOW_KEY" \
  --arg keyLocation "https://${HOST}/${INDEXNOW_KEY}.txt" \
  --argjson urlList "$URL_JSON" \
  '{host: $host, key: $key, keyLocation: $keyLocation, urlList: $urlList}')

for E in "${ENGINES[@]}"; do
  R=$(curl -s -o /dev/null -w "%{http_code}" -X POST "https://$E/indexnow" -H "Content-Type: application/json; charset=utf-8" -d "$PAYLOAD")
  case "$R" in 200|202) echo "✅ $E: $R";; *) echo "⚠️  $E: $R";; esac
done
