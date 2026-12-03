---
name: new-event
description: Create a new Nunify event and set up its structure from a brief, covering dates, timezone, rooms, tracks, speakers, sessions and ticket types. Use when the user wants to create, start, set up or duplicate an event or webinar in Nunify.
---

# New event

Build an event from a brief. Any text after the command is the brief. Follow the `basics` skill for the rules on times, batches and missing values.

## 1. Collect the brief

You need these before creating anything. Ask for what is missing, in one message:

- Event name
- Start date
- Timezone, as an IANA name such as `Europe/Berlin`
- Kind: event or webinar

The defaults are a start date 14 days from now and `Asia/Kolkata`. Do not rely on them: an event in the wrong timezone has every session at the wrong hour.

Also ask whether to copy an existing event. If yes, find it with `search_events` and pass its id as `template_id`.

## 2. Check for a duplicate

Call `search_events` with the name. If an event with that name already exists in the same team, show it and ask whether to continue or use that one.

## 3. Create the event

Call `create_event`. If the user belongs to several teams, ask which team and pass `team_id`; team ids are in `search_events` results.

Copying from a template runs in the background. Tell the user the content may take a few minutes to appear, and read the event before adding to it so you do not duplicate what the copy brings.

## 4. Build the structure, in this order

Each step needs ids from the one before. Skip a step the brief does not cover; do not fill it with invented content.

1. **Locations** with `create_locations`: rooms, halls and stages.
2. **Tracks** with `create_tracks`: each needs a title and a hex colour from the user.
3. **Session categories** with `create_session_categories`: each needs a title and an image URL from the user. If they have no images, skip categories and say so.
4. **Speakers** with `create_speakers`: each needs a first name and an email.
5. **Sessions** with `create_sessions`: use the location, track and speaker ids returned above. For a long agenda in a file, use the `import-agenda` skill.
6. **Ticket types** with `create_ticket_type`: name, price, currency, quantity and sale window. Ask before creating a paid ticket if the price or currency was not stated.

## 5. Report back

Give a short summary: the event name and code, and a count of what was created under each heading. List anything skipped and what you need to finish it. Suggest `/nunify:prelaunch-check` once the content is in.

Do not publish, activate or send anything during setup.
