---
name: event-site
description: Build and edit the Nunify registration site for an event: pages, sections, blocks, colours, fonts and navigation. Use when the user wants to create a landing page, add a section such as speakers or FAQ, change the hero text, restyle the site to match a brand, or reorder what is on a page.
---

# Event site

The registration site is the public website for the event. Changes are live as soon as they are made: there is no draft. Follow the `basics` skill for the general rules.

## How the site is built

- A **site** has a theme (colours), typography, navigation and pages.
- A **page** has a title, a slug and an ordered list of sections. The home page has slug `/`.
- A **section** is a horizontal band with its own background and padding.
- A **block** is one thing inside a section: a heading, text, image, button, or a list such as speakers or agenda. Blocks can nest inside rows, columns and grids.

## Read before you change

1. `read_site` gives the theme, typography, navigation and page list.
2. `read_site_pages` with action `get` gives one page with all its sections and blocks.
3. Tell the user what is there before proposing changes. On a site with content, never rebuild a page when an edit would do.

## Adding content

Prefer presets over building from single blocks. A preset is a finished, designed section.

1. `read_site_sections` with action `list_presets` lists presets by category.
2. `add_site_section_preset` adds one to a page.
3. `read_site_sections` with action `get_section` shows the blocks it created.
4. `update_site_block` fills in the real text and images.

To add a single block, call `read_site_sections` with action `get_block_schema` for that block type first. Never guess a block's properties.

## Editing

- **Text or image in a block**: `update_site_block`. Properties merge with what is there, one level deep, so send only what changes.
- **Section background, padding, alignment**: `update_site_section_styles`.
- **Order**: `reorder_site_sections` and `reorder_site_blocks`. Pass the full list of ids. Use these to move things; do not remove and re-add, which loses content.
- **Page title or slug**: `update_site_page`. Changing a slug breaks links people have already shared, so ask first.
- **A similar page**: `duplicate_site_page`, then edit the copy.

## Colours and fonts

`update_site_settings` with target `theme`, `typography` or `navigation`.

- In blocks, use theme colour variables such as `rgba(var(--theme-primary-color), 1.0)`, not fixed hex values. Then a theme change restyles the whole site.
- For typography, send the complete token set. The update replaces nested values and does not merge them.
- If the request is vague, such as "make it look more modern", propose specific colours and fonts and get a yes before changing anything.

To match a brand, ask for the brand colours and font, or for the company website to take them from. Do not guess brand colours from the name.

## Writing copy

Use facts from the event: read the agenda, speakers and tickets and use real names, dates and prices. Leave out a section the event has no content for; an empty speakers section looks worse than none. Never write placeholder text into a live site.

## Before removing anything

`remove_site_block`, `remove_site_section` and `delete_site_page` cannot be undone. Say exactly what will go and wait for a clear yes. The home page cannot be deleted.

## After changes

List what changed, page by page, and ask the user to look at the site on a phone as well as a desktop.
