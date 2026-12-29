// PreToolUse hook. "always" asks every time; "if-live" asks only when the call
// publishes now or schedules a send, so creating drafts stays prompt-free.
import { readFileSync } from "node:fs";

const mode = process.argv[2];

function goesLive(value) {
  if (Array.isArray(value)) return value.some(goesLive);
  if (value === null || typeof value !== "object") return false;
  if (value.publish === true) return true;
  if (typeof value.scheduled_at === "string" && value.scheduled_at !== "") return true;
  return Object.values(value).some(goesLive);
}

let call = {};
try {
  call = JSON.parse(readFileSync(0, "utf8"));
} catch {
  // An unreadable call is treated as live: asking once too often is the safe side.
  call = { tool_input: { publish: true } };
}

if (mode === "if-live" && !goesLive(call.tool_input)) process.exit(0);

process.stdout.write(
  JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "ask",
      permissionDecisionReason:
        "This Nunify action deletes data or reaches attendees, and may not be reversible. Check the event and the details before allowing it.",
    },
  }) + "\n",
);
