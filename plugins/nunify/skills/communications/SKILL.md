---
name: communications
description: Draft, test, schedule and send Nunify emails (mailers) and push or in-app notifications to attendees. Use when the user wants to email attendees, send a reminder, announce something, set up a registration confirmation, write a campaign, or check how an email performed.
---

# Communications

Email and notifications reach real people and cannot be recalled. The order is always: draft, test, show, confirm, send. Follow the `basics` skill for the general rules.

## Pick the channel

- **Mailer**: email. Confirmations, reminders, promotions, waitlist and order emails.
- **Notification**: push and in-app announcement, with an optional button. Set `email_notification` to also send it as an email.

If the user says "message" or "announce" and the channel is unclear, ask.

## Emails

1. **Find the event** and call `read_mailers` with action `list`. If a mailer of the same kind already exists, ask whether to edit it or add another. Two active registration confirmations means two emails per registration.
2. **Settle the four required things** with the user: name, kind, audience and subject. The audience is `Everyone` or `Group`; for a group, get ids from `read_groups`. Never assume the audience. The kind cannot be changed later.
3. **Create it** with `create_mailer`. It starts inactive. To start from a preset design, call `read_email_templates` with action `list_email_template_presets` and pass the chosen one as `new_template_id`.
4. **Write the body** with `update_email_template`, using the mailer's `email_template_id`. Use MJML in `content` with `is_custom` false unless the user supplies finished HTML.
5. **Personalise** with merge tags, written `||*First Name*||`. Common ones: `||*Full Name*||`, `||*Company*||`, `||*Ticket Type*||`, `||*Start Date*||`, `||*Start Time*||`, `||*Venue Name*||`, `||*Web App Link*||`, `||*User QR Code*||`. Any additional registration field works by its display name. Copy tags exactly: a misspelt tag is sent as literal text.
6. **Test** with `send_test_mailer`. It goes to the signed-in author's own address. Ask them to check it on a phone as well.
7. **Confirm.** Show the subject, the audience with its size, and the send time. Wait for a clear yes.
8. **Send or schedule.**
   - Now: `activate_mailer`. For reminder and promotion mailers this queues the send to everyone in the audience at once.
   - Later: `update_mailer` with `scheduled_at`, in the event's local time. Only reminder and promotion mailers can be scheduled.

An active reminder or promotion mailer cannot be edited. To change one, `deactivate_mailer` first, or `duplicate_mailer` and edit the inactive copy.

## Notifications

1. Get the text and the audience from the user. Do not write the announcement for them unless they ask for a draft.
2. Call `create_notification` without `publish` and without `scheduled_at`. This makes a draft.
3. Show the draft: title, text, button label and link, and audience.
4. After a clear yes, call `publish_draft_notification` to send now, or `update_notification_schedule` to send later.

Keep notification text short: the lock screen shows about two lines. A button needs both `cta_text` and `cta_url`.

## Results

`read_mailers` with action `status` gives delivery and open numbers for one mailer. `read_analytics` with action `outreach` gives the email funnel for the whole event. Report rates with the counts behind them, such as "412 of 1,030 opened (40%)".
