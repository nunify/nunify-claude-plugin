# Nunify plugin for Claude

Plan, build, check and report on Nunify events from Claude.

## What is in it

| Piece | What it does |
| --- | --- |
| Nunify connection | Connects Claude to your Nunify account at `https://app.nunify.com/mcp`. You sign in with your Nunify login; no key to copy. |
| `/nunify:new-event` | Creates an event from a brief and sets up rooms, tracks, speakers, sessions and tickets. |
| `/nunify:import-agenda` | Loads sessions and speakers from a spreadsheet, PDF or pasted text, with a preview before anything is written. |
| `/nunify:communications` | Drafts, tests, schedules and sends emails and notifications. |
| `/nunify:prelaunch-check` | Audits an event and lists what is missing or broken before launch. Read-only. |
| `/nunify:event-report` | Writes a report from the event's analytics, orders, polls and surveys. Read-only. |
| `/nunify:registration-ticketing` | Ticket types, add-ons, coupon codes, the registration form and custom forms. |
| `/nunify:event-site` | Builds and edits the registration site: pages, sections, blocks, colours and fonts. |
| `/nunify:engagement` | Polls and surveys: create, schedule, publish and read results. |
| `/nunify:flows` | Zuno flows: start from a template, validate, publish and review results. |
| `/nunify:exhibitors-sponsors` | Loads exhibitors and sponsors from a list, with categories and tiers. |
| `/nunify:attendees-groups` | Adds and updates attendees, and builds static and dynamic groups. |
| `/nunify:app-content` | Info pages, gallery albums and the groups shown in the people directory. |
| `/nunify:zuno-assistant` | The event assistant's greeting, suggested prompts, tone and event information. |
| `/nunify:whitelabel-check` | Checks white-label readiness for the mobile app, web address and mail domain, from what the White-labelling page shows. |
| `basics` skill | Loaded by Claude when needed: Nunify's vocabulary and the rules for using its tools safely. |
| `prelaunch-auditor` agent | Runs the pre-launch checks with read-only tools. |
| Confirmation hook | Asks before any action that deletes data or reaches attendees. |

You can also just ask in plain words, such as "is Summit 2027 ready to launch?".

## Data

The plugin sends data to one place: your Nunify account at `https://app.nunify.com/mcp`. Claude sends the tool calls needed for what you ask, such as the event id and the sessions to create, and receives your event data back. Nunify handles that data under its [privacy policy](https://www.nunify.com/legal/privacy).

The confirmation hook is a small Node script that runs on your computer, so it needs Node.js installed. It reads the pending tool call to decide whether to ask you first, and sends nothing anywhere.

## Other assistants

`openai/` holds the manifest and connection file for the ChatGPT and Codex plugin directory. `node scripts/build-openai.mjs` assembles the upload from the same skills and writes `dist/nunify-openai-plugin.zip`. That package has no hook and no agent, because the directory does not accept hooks; the pre-launch checks travel inside the skill instead.

## Install

In Claude Code:

```bash
claude plugin marketplace add nunify/nunify-claude-plugin
```

```bash
claude plugin install nunify@nunify
```

Then run `/mcp` inside Claude Code, choose the Nunify server and sign in.

## Layout

```text
.claude-plugin/marketplace.json     marketplace listing
plugins/nunify/
  .claude-plugin/plugin.json        manifest
  .mcp.json                         Nunify connection
  skills/<name>/SKILL.md            the slash commands and the basics skill
  agents/prelaunch-auditor.md       read-only audit agent
  hooks/hooks.json                  which tool calls ask first
  scripts/confirm.mjs               the hook
```

## Working on the plugin

Check the files:

```bash
claude plugin validate .
```

Try it without installing:

```bash
claude --plugin-dir plugins/nunify
```

Each skill keeps its frontmatter to `name` and `description`, so the same files work in Claude Code and when uploaded to claude.ai.

The hook's list of tools follows the ones the Nunify server marks as destructive, plus `ban_attendee`. The hook lists each tool by its exact name and matches it under any server name, so it works however Nunify is connected. When a tool is added there, add its name to `hooks/hooks.json`.
