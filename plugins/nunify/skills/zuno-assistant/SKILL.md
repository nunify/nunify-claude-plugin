---
name: zuno-assistant
description: Set up Zuno, the AI assistant inside a Nunify event: its greeting, suggested prompts, tone of voice and the information it works from. Use when the user wants to change how the event assistant greets attendees, what questions it suggests, how formal it sounds, or what it knows about the event.
---

# Zuno assistant

Zuno is the AI assistant attendees talk to inside the event. These settings change what every attendee sees and reads, at once. Follow the `basics` skill for the general rules.

## Read first

`read_zuno_settings` with action `get` returns:

- the greeting and the suggested prompts,
- `register_name`: how formally Zuno speaks,
- each prompt section with its text, whether it is `editable`, and its `updated_at`,
- which of Zuno's capabilities are on.

Show the user the current settings before proposing changes.

## Greeting, prompts and tone

`update_zuno_settings`:

- `greeting_message`: the first thing Zuno says. One or two short sentences.
- `prompts`: the suggestions attendees can tap. This replaces the whole list, so send every prompt that should remain.
- `register`: `formal`, `neutral` or `light`. `default` returns to the platform default, which is neutral.

Good suggested prompts are questions this event can answer well: "What's on this afternoon?" works when there is an agenda; "Who should I meet?" needs attendee interests. Check the event has the content before suggesting a prompt.

## What Zuno knows

Prompt sections hold information about the event that Zuno reads, such as the venue or the dress code.

1. Only sections with `editable` true can be rewritten.
2. Write **plain information, not instructions**. "Lunch is served in Hall B from 12:30" is right. "Always tell people about lunch" is not what a section is for.
3. Leave out the section's wrap tag when you rewrite it.
4. Call `update_zuno_prompt_section` with the `section_key`, the new `text`, and `expected_updated_at` set to the `updated_at` you read. If someone else changed the section meanwhile, the update is refused: read again and redo the edit on the new text.

`read_zuno_settings` with action `list_prompt_revisions` shows a section's history, which is how to recover earlier wording.

Show the user the old and new text side by side and wait for a yes before saving. Use facts from the event or from the user; never invent details for Zuno to repeat to attendees.

## What this does not cover

Guided, step-by-step conversations are flows: see the `flows` skill. Turning Zuno's capabilities on or off is done in the Nunify CMS.
