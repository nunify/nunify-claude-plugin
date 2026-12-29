---
name: flows
description: Create, edit, validate, publish and review Zuno flows in a Nunify event. A flow is a guided, step-by-step conversation the event's AI assistant runs with an attendee, such as building a personal agenda or finding people to meet. Use when the user asks about flows, guided journeys, or wants to see how a flow is performing.
---

# Flows

A flow is a short guided conversation that Zuno, the event's AI assistant, runs with an attendee. Each flow asks a few questions and ends with an answer built from the event's own content. Follow the `basics` skill for the general rules.

## Kinds of flow

- **Nunify flows** ship with the product. Their steps are fixed; the wording can be overridden.
- **Template copies** start from a template and can then be changed freely.
- **Custom flows** are written from scratch as a definition.

## Start with what the event is ready for

1. `list_flows` shows the event's flows with their status and **readiness**: what the event still lacks for each. A flow that recommends sessions needs an agenda; one that suggests people needs attendee interests.
2. `list_flow_templates` shows the templates with this event's readiness for each.

Report readiness before anything else. Publishing a flow the event cannot feed gives attendees empty answers. Fix the gap first, for example with the `import-agenda` skill.

## Create and edit

1. `create_flow` with a `template_key`. Write a `spec` from scratch only when no template fits and the user has described the steps.
2. `get_flow` returns the draft, its readiness and its validation.
3. `update_flow`:
   - For a Nunify flow, pass `overrides`: name, intro, step titles and the like.
   - For a template copy or custom flow, pass the whole `spec`.
   - `access_level` and `group_ids` limit who can start it.
4. `validate_flow` is a dry run of publishing. It returns every error and warning with a pointer to the place in the definition. Fix all errors; show the user the warnings.

Edit the definition you read. Do not rewrite a flow from memory, because steps and options are referred to by id.

## Publish

Show the user the flow's name, who can start it, and its steps in plain words. After a clear yes, call `publish_flow`. Attendees see it when it is published, enabled and ready.

`unpublish_flow` and `archive_flow` end the runs attendees have in progress. Say so before doing either.

## Results

`read_flow_results` gives starts, completions, where people drop off step by step, and what they picked. Test runs are not counted. Optional `from` and `to` narrow the period.

When reporting, name the step with the largest drop-off and suggest one change to it. Do not edit a published flow on the strength of a handful of runs.
