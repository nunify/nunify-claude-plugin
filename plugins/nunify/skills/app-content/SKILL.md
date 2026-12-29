---
name: app-content
description: Manage the content pages of a Nunify event app: Info pages with tabs and sections, Gallery albums, and the groups shown in the Connect people directory. Use when the user wants to add venue, travel or FAQ information, create photo albums, or choose which attendee groups appear in networking.
---

# App content

These are features of the event app. Each one is addressed by a `feature_selection_id`. Follow the `basics` skill for the general rules.

## Find the feature first

Call `read_event_content` to list the event's features and their ids. An event can have more than one Info or Gallery feature, so when there are several, ask which one. If the feature the user wants is not there, it has to be added in the Nunify CMS; these tools cannot add features.

## Info pages

An Info page holds practical information: venue, travel, wifi, dress code, FAQ. It has contact details, and tabs that each hold titled sections of text.

1. `read_info` with action `get` shows the page.
2. `update_info` sets the page's contact email, phone and website.
3. `create_info_tabs` adds tabs with their sections. Each section needs a title and content.
4. `update_info_tab` changes one tab; `reorder_info_content` changes the order.

Write only what the user gave you or what the event data shows. Wrong practical information, such as an address or a wifi password, causes real problems on the day. Ask for missing facts; do not fill gaps.

`delete_info_content` cannot be undone. Confirm first.

## Gallery albums

1. `read_albums` with action `list`.
2. `create_albums` with a title and a kind for each. Take the kind from the tool's own list. `access_level` is `Everyone` or `Group`.
3. `update_album` and `reorder_albums` to change them.

Photos and videos are uploaded in the app or the CMS, not through these tools. Deleting an album removes what is in it, so confirm first.

## Connect groups

The Connect feature is the people directory. Attendees browse it by group, and each group shown is one attendee group under a title.

1. `read_connect_groups` with action `list`.
2. `read_groups` to find the attendee group to show. If it does not exist yet, create it with the `attendees-groups` skill.
3. `create_connect_groups` with a `title` and a `group_id` for each. An attendee group can appear in Connect only once.
4. `update_connect_group` and `reorder_connect_groups` to rename and order them.

Ask what titles attendees should see: "Speakers" reads better than an internal group name such as "spk_2026_final".
