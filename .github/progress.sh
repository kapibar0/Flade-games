#!/usr/bin/env bash
# Редактирует стартовое сообщение: чек-лист этапов сборки (✅ готово, ❌ ошибка, ⏳ ещё не сделано).
# Нужны env: TITLE, MSG_ID, STAGES ("id|подпись;id|подпись"), STEPS (toJSON(steps)).
nl=$'\n'
repo="${GITHUB_REPOSITORY#*/}"
url="${GITHUB_SERVER_URL}/${GITHUB_REPOSITORY}"
ver=$(grep -oP "APP_VERSION = '\K[^']+" game.js || echo '?')
text="${TITLE}${nl}<a href=\"${url}\">${repo}</a>${nl}Версия ${ver}"
if [ -n "$EXTRA" ]; then text="${text}${nl}${EXTRA}"; fi
IFS=';' read -ra items <<< "$STAGES"
for it in "${items[@]}"; do
  id="${it%%|*}"
  label="${it#*|}"
  oc=$(printf '%s' "$STEPS" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const j=JSON.parse(s);process.stdout.write((j[process.argv[1]]||{}).outcome||"")})' "$id" 2>/dev/null)
  case "$oc" in
    success) mark="✅" ;;
    failure) mark="❌" ;;
    *) mark="⏳" ;;
  esac
  text="${text}${nl}${mark} ${label}"
done
bash .github/tg.sh edit "$MSG_ID" "$text"
exit 0
