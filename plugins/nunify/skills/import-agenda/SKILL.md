---
name: import-agenda
description: Import an agenda into a Nunify event from a spreadsheet, CSV, PDF, document or pasted text, creating the locations, tracks, speakers and sessions it describes. Use when the user wants to load, upload, import, bulk-add or sync sessions and speakers into an event.
---

# Import agenda

Turn the user's agenda into sessions in Nunify. Any text after the command names the event and the source. Follow the `basics` skill for the rules on times, batches and missing values.

## 1. Find the event and read what is there

1. Find the event with `search_events`. Note its timezone and dates.
2. Call `read_agenda` with action `metadata` for existing tracks, categories, locations and dates.
3. Call `read_agenda` with action `list_sessions`, paging until done, and `read_speakers`, paging until done.

## 2. Parse the source

Read the whole file. For each session extract: title, date, start time, end time, room, track, category, description and speakers. For each speaker extract: first name, last name, email, job title, company and bio.

- Times in the file are taken as local to the event. If the file states a different timezone, convert and tell the user.
- A session outside the event's dates is probably a typing error. Flag it.
- A row with no end time is not importable. Do not assume a length.

## 3. Match against Nunify

- **Locations and tracks**: match by name, ignoring case and extra spaces. "Hall A" and "hall a" are the same room.
- **Speakers**: match by email. Without an email, a speaker cannot be created.
- **Sessions**: a session with the same title and start time already exists. Do not create it again.

## 4. Show the plan and wait

Before writing anything, show:

- Counts: sessions to create, sessions already present, speakers to create, speakers reused, new locations, new tracks.
- A table of the first 10 sessions as they will be created.
- **Problems**, each with its row: missing end time, missing speaker email, new track with no colour, date outside the event, two sessions in one room at the same time.

Ask the user to fix or skip each problem, then to confirm. Rows they choose to skip stay out; list them in the final report.

## 5. Create, in order

1. `create_locations` for new rooms.
2. `create_tracks` for new tracks, with the colours the user gave.
3. `create_speakers` for new speakers.
4. `create_sessions`, 10 at a time, using the ids from steps 1 to 3 and from the metadata.

A parent session with sub-sessions: create the parent first with `is_session_group` true, then the children with its id as `session_group_id`.

If a batch fails, stop. Report what was created so far and the error. Do not retry the whole import: the sessions already created would be duplicated.

## 6. Verify and report

Call `read_agenda` `list_sessions` again and compare the count with the plan. Report created, skipped and failed, with the reason for each skipped row.

To change sessions that already exist, use `update_session` one at a time. Its `speakers` and `track` lists replace the current ones, so send the full list.
