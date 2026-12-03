---
name: prelaunch-check
description: Audit a Nunify event before it opens for registration or goes live, and list what is missing, broken or inconsistent across the agenda, speakers, tickets, registration form, site, emails and engagement. Use when the user asks whether an event is ready, wants a pre-launch check, a QA pass or a review before publishing or announcing.
---

# Pre-launch check

A read-only audit. It changes nothing in Nunify. Any text after the command names the event.

## 1. Find the event

Call `search_events`. If more than one event matches, ask which. Note the event id, name, code, dates and timezone.

## 2. Run the audit

Hand the audit to the `prelaunch-auditor` agent. Give it the event id, name, dates and timezone, and anything the user said to focus on or ignore.

If that agent is not available here, or it reports that it has no Nunify tools, run the audit yourself with the `read_*` tools and `list_flows` only, covering in turn: event basics, agenda, speakers, tickets, registration form, site, emails, notifications, engagement, sponsors and exhibitors. Apply the same severity levels as below.

## 3. Present the findings

Start with one line: ready, ready with warnings, or not ready, and the count at each level.

Then list findings, most serious first:

- **Blocker**: attendees would hit a broken or wrong experience. Fix before launch.
- **Warning**: looks unfinished or risks confusion. Should be fixed.
- **Note**: optional polish.

Each finding names the item, says what is wrong, and gives the fix. Group the same problem across many items into one finding with the list beneath it: "7 sessions have no location", then the titles.

Also say what could not be checked, so a clean result is not read as wider than it is.

## 4. Offer the fixes

Ask which findings to fix. Fix only those, one area at a time, following the `basics` skill. Anything that sends, publishes or deletes still needs its own confirmation.
