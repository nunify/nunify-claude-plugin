---
name: engagement
description: Create, schedule, publish and review Nunify polls and surveys. Use when the user wants a live poll for a session, a word cloud, a post-event feedback survey, to schedule when a poll opens or closes, or to see poll and survey results.
---

# Engagement

Polls and surveys are created as drafts. Attendees see them only once published, and a published one cannot go back to draft. Follow the `basics` skill for the general rules.

## Polls

A poll is one question, answered live. It is multiple choice or a word cloud.

1. Get the question and the options from the user. Do not write poll questions for them unless they ask for suggestions, and then show the suggestions first.
2. `create_poll` without `publish`. Up to 10 per call.
   - Multiple choice needs at least two `poll_options`.
   - A word cloud sets `is_word_cloud` true and takes no options.
   - `view_results` is `always`, `after_voting` or `after_poll_closed`.
   - The audience is `Everyone` or `Group`; for a group, get ids from `read_groups`.
3. Show the draft and get a yes.
4. Open it:
   - Now: `publish_poll`.
   - At a set time: `update_poll_schedule` with a future `scheduled_at` in the event's local time. Use this to open a poll when a session starts.
5. `close_poll` stops answers. `reopen_poll` allows them again.

For a session with several polls, create them all as drafts beforehand and publish each one when the speaker reaches it.

## Surveys

A survey is several questions, usually feedback.

1. Ask who it is for and when it goes out: during the event, straight after, or after one session.
2. `read_surveys` with action `list_templates` and `include_questions` true. Use a template if it fits.
3. `create_survey` with a `template_id` or your own `questions`. Keep the user's title.
4. Change questions with `create_question`, `update_question` and `delete_question`, passing the `survey_id`.
5. Show the title and every question. Get a yes.
6. `publish_survey` now, or `update_survey_schedule` for later.

Keep feedback surveys short: five to eight questions, one overall rating, one open question. Long surveys get few answers.

## Results

- Polls: `read_polls` with action `get`.
- Surveys: `read_surveys` with action `get_results`.
- All responses as a spreadsheet: `export_survey_responses`. This emails a download link to the signed-in author; it does not return the file.

Report counts with percentages, and say how many people answered out of how many could. A result from 9 answers should not be presented like one from 900.

## Deleting

`delete_poll`, `delete_survey` and `delete_question` remove the answers too. Close instead of deleting unless the user wants the data gone.
