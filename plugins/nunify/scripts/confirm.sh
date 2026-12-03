#!/bin/sh
# PreToolUse hook. "always" asks every time; "if-live" asks only when the call
# publishes now or schedules a send, so creating drafts stays prompt-free.
input=$(cat)

if [ "$1" = "if-live" ]; then
  if ! printf '%s' "$input" | grep -Eq '"publish"[[:space:]]*:[[:space:]]*true|"scheduled_at"[[:space:]]*:[[:space:]]*"'; then
    exit 0
  fi
fi

cat <<'JSON'
{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"ask","permissionDecisionReason":"This Nunify action deletes data or reaches attendees, and may not be reversible. Check the event and the details before allowing it."}}
JSON
