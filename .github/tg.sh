#!/usr/bin/env bash
# Telegram notifications for CI. Never fails the calling step.
#   tg.sh "text"            sends a new message and saves its id as msg_id in GITHUB_OUTPUT
#   tg.sh edit <id> "text"  edits that message; sends a new one if there is no id or the edit fails
TOKEN=$(printf '%s' "$TG_TOKEN" | tr -d '[:space:]')
CHAT=$(printf '%s' "$TG_CHAT_ID" | tr -d '[:space:]')
if [ -z "$TOKEN" ] || [ -z "$CHAT" ]; then
  echo "Telegram secrets not set, skipping"
  exit 0
fi
TMP="${RUNNER_TEMP:-/tmp}"
OUT="$TMP/tg.json"
MSG="$TMP/tg-msg.txt"

# Text goes through a UTF-8 file: on Windows, curl.exe mangles non-ASCII command-line arguments.
call() {
  local method="$1"; shift
  printf '%s' "$TEXT" > "$MSG"
  curl -sS -o "$OUT" -w '%{http_code}' -X POST "https://api.telegram.org/bot${TOKEN}/${method}" \
    --data-urlencode "chat_id=${CHAT}" \
    --data-urlencode "parse_mode=HTML" \
    --data-urlencode "disable_web_page_preview=true" \
    "$@" \
    --data-urlencode "text@${MSG}"
}

send() {
  local code id
  code=$(call sendMessage) || code=000
  echo "Telegram send HTTP: ${code}"; cat "$OUT" 2>/dev/null; echo
  id=$(grep -oP '"message_id":\K[0-9]+' "$OUT" 2>/dev/null | head -1)
  if [ -n "$GITHUB_OUTPUT" ] && [ -n "$id" ]; then echo "msg_id=$id" >> "$GITHUB_OUTPUT"; fi
}

if [ "$1" = "edit" ]; then
  ID="$2"; TEXT="$3"
  if [ -n "$ID" ]; then
    code=$(call editMessageText --data-urlencode "message_id=${ID}") || code=000
    echo "Telegram edit HTTP: ${code}"; cat "$OUT" 2>/dev/null; echo
    if [ "$code" = "200" ]; then exit 0; fi
  fi
  send
else
  TEXT="$1"
  send
fi
exit 0
