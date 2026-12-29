---
name: exhibitors-sponsors
description: Add and manage exhibitors, sponsors and their categories or tiers in a Nunify event. Use when the user has a list of exhibitors or sponsors to load, wants to set up sponsor tiers such as Gold and Silver, assign booths, or update a company's details and logo.
---

# Exhibitors and sponsors

Follow the `basics` skill for the general rules. Company names, logos and tiers are commercial commitments, so never guess them.

## Exhibitors or sponsors

- An **exhibitor** has a booth and a presence at the event: booth number, location, contact details, and optionally categories.
- A **sponsor** is shown by tier. Every sponsor must belong to a sponsor category, which is the tier.

One company can be both. Ask if it is unclear which the user means.

## Loading a list

1. **Find the event** and read what exists: `read_exhibitors` or `read_sponsors` with action `list`, and action `list_categories`.
2. **Read the user's list** and show how you will map its columns. Point out rows with no name, and names that look like duplicates of each other or of what is already there.
3. **Categories first.**
   - Sponsors: create the tiers with `create_sponsor_category`, in the order they should appear. Each sponsor needs a `sponsor_category_id`.
   - Exhibitors: `create_exhibitor_category` if the user groups them, for example by product area.
4. **Confirm** the count per tier or category.
5. **Create** with `create_sponsor` or `create_exhibitor`, 10 per call. Report progress between batches.
6. **Read back** the totals and list anything that failed.

## Fields worth asking for

- **Both**: name (required), about, website, email, phone, logo.
- **Exhibitors**: `booth_no`, and `location_id` from `read_locations` if booths are in named halls.
- **Sponsors**: `position` sets the order inside a tier.

Logos are passed as an image URL in `logo_image_url`. The URL must be public. If the user has only files, say that logos have to be uploaded in the Nunify CMS and load everything else now.

Interests and services (`interest_ids`, `services_offered`, `services_needed`) drive matchmaking. Take ids from `read_interests` and `read_services` with action `list`. Leave them empty when the user gives none.

## Updating

`update_exhibitor`, `update_sponsor` and the category update tools change one record. To move a sponsor to another tier, update its `sponsor_category_id`.

## Deleting

Deleting a category affects everything in it. Read what it contains, tell the user, and wait for a clear yes. The same goes for deleting an exhibitor or sponsor that attendees may already have saved or messaged.
