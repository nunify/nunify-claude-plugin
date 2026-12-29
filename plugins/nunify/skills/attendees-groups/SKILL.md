---
name: attendees-groups
description: Add, find, update and organise attendees in a Nunify event, and build attendee groups. Use when the user wants to add people from a list, look someone up, fix an attendee's details, create a group such as VIPs or speakers, add people to a group, or ban or remove someone.
---

# Attendees and groups

Attendee records are personal data about real people. Read only what the task needs, and never show a whole attendee list when a count or a few rows answers the question. Follow the `basics` skill for the general rules.

## Finding people

`read_attendees` with action `list` searches by name, email, phone or external id, and filters by group or ticket type. Results are paged. For "how many", report the count; do not page through everyone.

## Adding attendees

1. **Check the event's unique identifier.** It is email, phone or external id, and every attendee must have it. `read_attendees` metadata says which, and lists the additional fields with their ids and option ids.
2. **Read the user's list** and show the mapping. Stop on rows missing a first name or the identifier, and on duplicates within the list.
3. **Ask which ticket type** people should get if the event has tickets. Do not pick one.
4. **Say what creating does.** Depending on how the event is set up, a new attendee may receive a registration confirmation email. If an active confirmation mailer exists (`read_mailers`), tell the user before creating anyone.
5. **Create** with `create_attendee`, 10 per call, reporting progress.
6. **Read back** the totals and list the rows that failed with the reason.

Values for choice-type additional fields are option ids, not the option text.

For a large list, say that the import tool in the Nunify CMS is faster than creating people ten at a time, and offer to continue anyway.

## Updating

`update_attendee` changes one person's profile, interests, services and additional fields. Look the person up first and confirm you have the right one when names are similar.

## Groups

A group decides who sees a session, a mailer, a poll or a page.

- **Static group**: `create_group` with a name, then `add_attendees_to_groups`.
- **Dynamic group**: `create_group` with `rule_sets`. People who match are added automatically, now and later. First call `read_groups` with action `list_rule_fields` and use only the field names it returns. Operators are `==`, `!=`, `contains`, `is_empty` and `is_present`.

Prefer a dynamic group when membership follows from data, such as everyone from one company or everyone with a given ticket. Check with `read_groups` that a group for the same thing does not already exist.

System groups, and groups tied to a ticket type, interest, add-on or service, cannot be deleted.

## Banning and deleting

- `ban_attendee` blocks one person from the event and stops their push notifications. `unban_attendee` reverses it.
- `delete_attendee` removes the person from the event.

Both act on a real person. Name the attendee, say what will happen, and wait for a clear yes each time. Never ban or delete in bulk from a filter without showing the list first.
