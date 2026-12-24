#!/usr/bin/env bash
# Sends a developer notification to Telegram. Never fails the calling step.
TOKEN=$(printf '%s' "$TG_TOKEN" | tr -d '[:space:]')
CHAT=$(printf '%s' "$TG_CHAT_ID" | tr -d '[:space:]')
if [ -z "$TOKEN" ] || [ -z "$CHAT" ]; then
  echo "Telegram secrets not set, skipping"
  exit 0
fi
OUT="${RUNNER_TEMP:-/tmp}/tg.json"
code=$(curl -sS -o "$OUT" -w '%{http_code}' -X POST "https://api.telegram.org/bot${TOKEN}/sendMessage" \
  --data-urlencode "chat_id=${CHAT}" \
  --data-urlencode "text=$1") || code=000
echo "Telegram HTTP: ${code}"
cat "$OUT" 2>/dev/null || true
echo
exit 0
