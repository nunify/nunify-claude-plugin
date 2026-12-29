---
name: registration-ticketing
description: Set up and change Nunify ticket types, add-ons, coupon codes, the registration form and custom forms. Use when the user wants to add or price tickets, open or close sales, create a discount or access code, add a question to registration, make a field mandatory, or build a separate form such as a travel or dietary form.
---

# Registration and ticketing

Follow the `basics` skill for the general rules. Prices and form questions are seen by the public as soon as the site is live, so read back what you are about to create before you create it.

## Tickets

1. **Find the event** and call `read_tickets` with action `list_ticket_types`. Never create a ticket type that already exists under another spelling; ask.
2. **Settle each ticket type** with the user: name, price, currency and how many are for sale. Ask for anything missing. A free ticket has `amount` 0.
3. **Create** with `create_ticket_type`, at most 10 per call.
   - `amount` is in major units: 49.50 means 49.50, not 4,950.
   - `compare_at_amount` is a reference value shown beside the price. It is never charged.
   - `quantity` is the stock. `max_registrations` limits how many one buyer can take.
   - `start_time` and `end_time` are the sale window, in the event's local time.
   - `is_hidden` keeps a ticket off the public page; `is_enabled` false stops sales.
   - `is_waitlist_enabled` lets people join a waitlist when it sells out.
4. **Change** with `update_ticket_type`. Once a ticket has paid orders its price may be frozen; if the server refuses, say so and suggest a new ticket type.

Early-bird pricing is two ticket types with sale windows that meet, not one ticket whose price changes.

## Add-ons

An add-on is an extra sold with a ticket, such as a workshop or dinner. Create with `create_addon`, passing `ticket_type_ids` to limit which tickets can buy it. Without them it is offered on every ticket.

## Coupon codes

`create_coupon_code` needs a `code` and a `kind`:

- **discount**: `discount_type` is `percentage` (with `discount_percent` 1 to 100, and an optional `max_discount` cap) or `flat` (with `discount_amount`).
- **access**: unlocks hidden ticket types without changing the price.

`quantity` is how many times the code can be used. `ticket_type_ids` limits it to some tickets. Ask the user for the code text; do not invent one. A 100% code makes a ticket free, so confirm it before creating.

## Registration form

1. Call `read_registration` with action `get_registration_form` to see the form, and `get_registration_form_metadata` for the default fields and the valid field type codes.
2. **Default fields first.** Company, designation, phone, about, date of birth and the like already exist. Show or require one with `update_default_user_field`. Do not create an additional field that duplicates a default one.
3. **Additional fields** with `create_additional_user_field`. Take `data_type` from the metadata; never guess the code. Choice fields need `options`. Pass `ticket_type_ids` to ask the question only for some tickets, and `dependency` to show it only after a particular answer.
4. Deleting a field with answers deletes the answers. Hide it instead unless the user wants the data gone.

Keep the form short. Each mandatory question costs registrations, so ask the user whether a new question really needs to be mandatory.

## Custom forms

A custom form is separate from registration: a travel form, a speaker brief, a dietary form. It lives in a Forms feature and is built from a shared pool of fields.

1. `read_custom_forms` with action `list_forms`.
2. `create_custom_form` makes a draft with no sections.
3. `create_custom_form_section` for each page or group of questions.
4. `create_custom_form_field` adds a question to the pool; `add_custom_form_section_field` places it on the form. A pool field can be on a form once.
5. Show the user the finished structure, then `publish_custom_form` after a clear yes. A published form cannot go back to draft; `close_custom_form` stops submissions.

## Orders

`read_orders` with action `list_orders` lists orders and can filter by status. Use it to answer questions such as how many orders are pending or abandoned. Orders cannot be refunded or edited through these tools.
