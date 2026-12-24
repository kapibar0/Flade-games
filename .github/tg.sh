#!/usr/bin/env bash
# Sends an HTML-formatted developer notification to Telegram without a link preview.
# Never fails the calling step.
TOKEN=$(printf '%s' "$TG_TOKEN" | tr -d '[:space:]')
CHAT=$(printf '%s' "$TG_CHAT_ID" | tr -d '[:space:]')
if [ -z "$TOKEN" ] || [ -z "$CHAT" ]; then
  echo "Telegram secrets not set, skipping"
  exit 0
fi
OUT="${RUNNER_TEMP:-/tmp}/tg.json"
# Text goes through a UTF-8 file: on Windows, curl.exe mangles non-ASCII command-line arguments.
MSG="${RUNNER_TEMP:-/tmp}/tg-msg.txt"
printf '%s' "$1" > "$MSG"
code=$(curl -sS -o "$OUT" -w '%{http_code}' -X POST "https://api.telegram.org/bot${TOKEN}/sendMessage" \
  --data-urlencode "chat_id=${CHAT}" \
  --data-urlencode "parse_mode=HTML" \
  --data-urlencode "disable_web_page_preview=true" \
  --data-urlencode "text@${MSG}") || code=000
echo "Telegram HTTP: ${code}"
cat "$OUT" 2>/dev/null || true
echo
exit 0
