---
name: event-report
description: Produce a report on a Nunify event from its analytics, covering registrations and revenue, check-ins, engagement, networking, email performance, polls and survey results. Use when the user asks how an event went or is going, wants a post-event summary, a stakeholder or sponsor update, or registration numbers.
---

# Event report

Write a report someone can forward to their manager. Any text after the command names the event and, optionally, a date range or audience. This skill only reads. Follow the `basics` skill for finding the event.

## 1. Scope

Find the event with `search_events`. From its dates, work out whether it is upcoming, running or over, and shape the report to match:

- **Upcoming**: registrations and revenue against time left, email performance. No check-in or engagement sections.
- **Running**: today's check-ins and activity first.
- **Over**: the full report.

If the user gave a date range, pass `start_date` and `end_date` to every analytics call.

## 2. Gather

Call these together where you can:

| Section | Tool and action |
| --- | --- |
| Headline numbers | `read_analytics` `overview` |
| Registrations, revenue, ticket mix, discounts | `read_analytics` `registrations` |
| Check-ins by location and session | `read_analytics` `checkins` |
| Active users and feature adoption | `read_analytics` `engagement` |
| Conversations and meetings | `read_analytics` `networking` |
| Email funnel | `read_analytics` `outreach` |
| Order problems | `read_orders` `list_orders` with status `payment_error`, then `abandoned` |
| Polls | `read_polls` `list` |
| Survey results | `read_surveys` `list`, then `get_results` for each published or closed survey |
| Flows | `list_flows`, then `read_flow_results` for published flows |

Skip a section the event does not use. An event with no surveys gets no survey section, not an empty one.

## 3. Write

Lead with a summary of three to five sentences: how many registered, how many came, the revenue, and the one or two things that stand out. Then one short section per area, each with a small table and a sentence saying what it means.

- Give every rate with its counts: "640 of 800 checked in (80%)".
- State the currency. Do not add up revenue across currencies.
- Compare only numbers Nunify returned. Do not quote industry benchmarks.
- Name the best and worst attended sessions when check-in data has them.
- Put survey free-text themes in your own words and quote at most three short answers, without names.
- End with up to five recommendations, each tied to a number in the report.

If a call fails or returns nothing, say which section is missing and why. Never fill a gap with an estimate.

## 4. Deliver

Give the report in the conversation. If the user wants a file or a page to share, offer a document. For the raw survey answers, `export_survey_responses` emails an XLSX to the signed-in author; ask before calling it.

Reports include attendee data. Keep names and emails out unless the user asks for them.
