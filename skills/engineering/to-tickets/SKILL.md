---
name: to-tickets
description: Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the repo's issue tracker in its ticket conventions.
disable-model-invocation: true
---

# To Tickets

Break a plan, spec, or conversation into a set of **tickets**: tracer-bullet vertical slices, each declaring the tickets that **block** it.

Publish to the repo's issue tracker and follow its documented ticket conventions (check `AGENTS.md`/`CLAUDE.md`).

## Process

### 1. Gather context

Work from whatever is already in the conversation context. If the user passes a reference (a spec path, an issue number or URL) as an argument, fetch it and read its full body and comments.

Find the **intent** and the **end state**: the spec's sections of those names, or, working from a conversation, the user's own sentences about what they want and how far, quoted word for word, and what is true when all of it is built. Read the intent at full strength. Every ticket carries both, and each ticket is one move toward the end state.

### 2. Explore the codebase (optional)

If you have not already explored the codebase, do so to understand the current state of the code. Ticket titles and descriptions should use the project's domain glossary vocabulary, and respect DRs (decision records) in the area you're touching.

Look for opportunities to prefactor the code to make the implementation easier. "Make the change easy, then make the easy change." A prefactor is a move that keeps behaviour, so it fits only where the end state behaves the same; merging two copies of an idea, or moving one kind of thing onto another's rules, is the change itself, and its ticket is judged on what the end state should do.

### 3. Draft vertical slices

Break the work into **tracer bullet** tickets.

Before drafting, read the repo's ticket conventions: its ticket format, and its parent or epic format if it has one. Draft in that format from the start, so the user reviews the same text that will be published.

<vertical-slice-rules>

- Each slice cuts a narrow but COMPLETE path through every layer (schema, API, UI, tests): vertical, NOT a horizontal slice of one layer
- A completed slice is demoable or verifiable on its own
- Each slice is sized to fit in a single fresh context window
- Any prefactoring should be done first
- Each ticket's **What to build** is everything it moves to the end state, renames and deletions included: the parallel copy it retires is deleted in the same ticket, and the name the end state uses is the name it lands with
- Each acceptance criterion checks the intent: a criterion that would pass on a half-done move is a proxy, so sharpen it until only the full move passes

</vertical-slice-rules>

Give each ticket its **blocking edges**: the other tickets that must complete before it can start. A ticket with no blockers can start immediately.

**Wide refactors are the exception to vertical slicing.** A **wide refactor** is one mechanical change (rename a column, retype a shared symbol) whose **blast radius** fans across the whole codebase, so a single edit breaks thousands of call sites at once and no vertical slice can land green. Don't force it into a tracer bullet; sequence it as **expand–contract**. First expand: add the new form beside the old so nothing breaks. Then migrate the call sites over in batches sized by blast radius (per package, per directory), each batch its own ticket blocked by the expand, keeping CI green batch to batch because the old form still exists. Finally contract: delete the old form once no caller remains, in a ticket blocked by every migrate batch. When even the batches can't stay green alone, keep the sequence but let them share an integration branch that all block a final integrate-and-verify ticket; green is promised only there.

### 4. Quiz the user

Present the proposed breakdown as a numbered list. For each ticket, show its full text as it will be published (What to build and every acceptance criterion), plus:

- **Title**: short descriptive name
- **Blocked by**: which other tickets (if any) must complete first
- **What it delivers**: the end-to-end behaviour this ticket makes work
- **Yours**: every constraint, criterion, stage or deferral that is yours rather than the user's or the spec's (a "no behaviour change" gate, a follow-up, a narrower scope), each flagged for the user to keep or cut

Ask the user:

- Does the granularity feel right? (too coarse / too fine)
- Are the blocking edges correct: does each ticket only depend on tickets that genuinely gate it?
- Should any tickets be merged or split further?
- Read together, do the tickets reach the end state, or does something it names fall between them?

Iterate until the user approves the breakdown.

### 5. Publish the tickets to the issue tracker

Publish the approved tickets to the repo's issue tracker, one ticket per slice, in dependency order (blockers first) so each ticket's blocking edges can reference real identifiers.

- Write each ticket in the repo's documented ticket format. If the repo documents none, use the template below.
- Use the tracker's native blocking relationship where it has one; otherwise list the blockers in the ticket body.
- If the source was a spec file, link it from every ticket, so whoever implements or reviews the ticket can find the spec.
- If the source was an existing issue, link each ticket to it as a child, per the repo's conventions.
- If the repo's conventions call for a parent issue, such as an epic, and none exists, create it first. Then link each ticket to it and fill in any part of the parent that needs the new ticket identifiers.

Work the **frontier**: any ticket whose blockers are all done. For a purely linear chain that means top to bottom.

Do NOT close or modify a parent issue that existed before this run.

<issue-template>

## Parent

A link to the spec file or parent issue this ticket came from (omit if there is neither).

## Intent

The intent from the spec or conversation, quoted word for word, and the end state this ticket moves toward. It ranks above the sections below: where a criterion and the intent disagree, the intent holds and the implementer raises the conflict.

## What to build

The end-to-end behaviour this ticket makes work, from the user's perspective, not layer-by-layer implementation, with the renames and deletions it brings toward the end state. Everything named here is built in this ticket.

## Acceptance criteria

- [ ] Criterion 1
- [ ] Criterion 2

## Blocked by

- A reference to each blocking ticket, or "None (can start immediately)". Omit this section when blockers were set as native edges.

</issue-template>

Whatever the format, avoid specific file paths or code snippets: they go stale fast. Exception: if a prototype produced a snippet that encodes a decision more precisely than prose can (state machine, reducer, schema, type shape), inline it and note briefly that it came from a prototype. Trim to the decision-rich parts, not a working demo, just the important bits.
