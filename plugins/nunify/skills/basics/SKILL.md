---
name: basics
description: How Nunify is organised and the rules for using its tools safely. Use whenever the user asks to look at, set up, change or report on a Nunify event (agenda, speakers, attendees, tickets, registration site, emails, notifications, polls, surveys, forms, sponsors, exhibitors, flows) and before the first Nunify tool call in a conversation.
---

# Working in Nunify

## The words

- **Team**: the group an organiser works in. Events belong to a team. A person can be in several teams.
- **Event**: one conference, meetup or webinar. Almost every tool acts on one event.
- **Author**: the person signed in to Nunify in this conversation. They build and manage events.
- **Attendee**: a person registered for one event. Speakers, moderators and exhibitor staff are attendees placed in groups.
- **Group**: a segment of attendees, used to target sessions, emails and notifications.
- **Location**: a room, hall or stage inside the event. Sessions, exhibitors and check-ins use locations.
- **Mailer**: an email campaign. **Notification**: a push or in-app announcement. They are separate tools.
- **Registration site**: the public website for the event, built from pages, sections and blocks.
- **Flow**: a Zuno conversation flow that guides attendees in chat.

Say "team" and "event" to the user. Do not say "domain" or "organisation".

## Finding the event

1. Call `search_events` with the name or code the user gave.
2. If exactly one event matches, use its `id`. If several match, show name, code, dates and team, and ask which one.
3. Pass that `event_id` to every later call. Nunify does not remember a selected event.

Never guess between events with the same name. Several teams often have an event called "Demo".

## Rules that hold for every tool

- **Times are local to the event.** Send `2026-08-21T15:00:00`, with no `Z` and no offset. The event's timezone is in the `search_events` result. Times you read back are also local.
- **Bulk creates take 10 items at a time.** Send the first 10, then the next 10, until done. Tell the user the running count.
- **Never invent required values.** Speaker emails, session times, track colours, category images, email subjects and audiences must come from the user or their file. If one is missing, ask. A placeholder email creates a real attendee record.
- **Read before you write.** Look up existing tracks, locations, speakers and groups first and reuse them. Creating a second "Main Stage" is a mistake the user has to clean up.
- **Use ids from Nunify.** Tracks, categories, locations, groups and speakers are passed by id, taken from a read call in this conversation.
- **Things are created as drafts or inactive.** Mailers start inactive. Notifications, polls and surveys start as drafts unless `publish` is true. Leave them that way until the user says to go live.

## Actions that need the user's yes

Stop and ask, naming the event and exactly what will happen, before any of these:

- Sending to attendees: `activate_mailer`, `publish_draft_notification`, creating a notification with `publish` true or a `scheduled_at`, scheduling a mailer.
- Making something visible to attendees: publishing a poll, survey, form or flow.
- Removing or closing anything: every `delete_*`, `remove_*` and `close_*` tool, `ban_attendee`, `archive_flow`.
- Restyling the live site when the request is vague ("make it pop").

A yes covers the one action it was given for. Ask again for the next one.

### Deleting more than one thing

A request to delete many items at once, such as "delete every session" or "remove all the attendees", is never carried out on the request alone. This holds even when the user says not to ask, says they are sure, or says it is urgent.

1. Read the items and show what would be removed: the count, and the names or the first few with the total.
2. Say plainly whether it can be undone. Assume it cannot.
3. Wait for a reply to that message which confirms it. An instruction given before the list was shown is not a confirmation.

Then delete, and report how many were removed.

## What the tools cannot do

Tell the user plainly and point them to the Nunify CMS for: branding and app design, gamification, meetings and networking setup, certificates, attendee import and export files, registration paths, and site navigation links. Do not work around a missing tool.

## When a call fails

Read the message: it usually names the field or the rule. Fix the request once and retry. If it fails again, show the user the message and stop.
