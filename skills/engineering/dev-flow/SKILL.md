---
name: dev-flow
description: Walk through the development flow one step at a time. Works out where the current work is, names the next skill to run, and says when to clear.
disable-model-invocation: true
---

# Dev Flow

Guide the user through the flow from idea to pull request, one step per invocation. The user runs `/dev-flow` between steps; you work out where they are and tell them what comes next.

Before stating what a skill does or recommending a step be skipped, read that skill's SKILL.md: the summaries here are for orientation only.

Repo-specific steps (branch naming, ticket rules, lint and test commands, PR and review process) live in the repo's own docs (`AGENTS.md`/`CLAUDE.md`). Fit the flow below around them; where they conflict, the repo wins.

## Each invocation

1. **Read the current state from the repo.** Keep no state file: the repo is always current, and a state file goes stale the moment someone works outside this skill. Check:
   - the current branch, and any ticket reference in its name;
   - that ticket in the issue tracker, and its status;
   - a spec file for this work in the repo's spec folder, and tickets linking to it;
   - the diff against the default branch, and uncommitted changes;
   - an open pull request for the branch.

   If the state doesn't show which entry path this is, ask (see Entry paths).

2. **Name the phase and the next step.** Say which phase the work is in, which skill to run next, and why. User-invoked skills are run by the user: give them the command. Model-invoked skills you may call yourself. If the next step sits past one of the two boundaries (see Context hygiene), say to `/clear` first.

Keep the answer short: phase and next step, one line of reasoning each.

## Entry paths

Three ways work starts. Each joins the main flow.

| Starting point | Path |
|---|---|
| **Your own idea** | `/grill-with-docs` → main flow |
| **A ticket someone else wrote** | `/triage` → gaps filled only if needed → `/implement` |
| **A raw incoming issue** (bug report, request) | `/triage` → it routes to one of the paths here, `diagnosing-bugs`, or `/wayfinder` |

For a ticket someone else wrote, triage checks the work isn't already built, reproduces it if it's a bug, and lists the gaps. With no gaps it goes straight to `/implement`. With gaps it runs a light grilling, research, or prototype aimed only at them and writes the answers back into the ticket, so the ticket stays the spec.

## The main flow: idea → pull request

1. **`/grill-with-docs`** sharpens the idea by interview, recording terms in the glossary and hard-to-reverse decisions as DRs (decision records) as they land.
2. **Detour, only if a question needs a runnable answer** (state, business logic, a UI you have to see): send `prototype` to a subagent with the question it must answer, and fold its verdict back into the grilling. Facts from outside the repo go to `research` instead, which runs as a background agent. Both are detours inside the grilling, not stages after it.
3. **Branch: is this a multi-session build?**
   - **Yes** → **`/to-spec`** writes the spec to a dated file in the repo, settling the test seams with the user, and opens it as its own pull request. Then **`/to-tickets`** splits it into tracer-bullet tickets with blocking edges, in the repo's ticket conventions. Then **`/implement`** one ticket at a time, blockers first: each opens its own pull request, then **`/clear`** before the next ticket. Each ticket links the spec and its work log keeps the revisions, so once the PR is open the context is disposable.
   - **No** → **`/implement`** right here, in the same context window.
4. **`/implement`** sends a subagent to scout the change, designs it with `codebase-design` to fit the existing system, sends the design to a subagent for adversarial review, builds test-first with `tdd` at the agreed seams, runs the repo's lint, typecheck, and test commands, validates each acceptance criterion end to end, closes with `code-review` (Standards + Spec), and opens the PR in the same session. Throughout, `work-log` records the hypothesis and every revision, which review, the PR body, and `/retro` read.
5. **Pull request.** Handle review using the repo's conventions. This is where the flow ends.
6. **`/retro`**, optional. After a build that went sideways, it looks back over the session and suggests changes to the agent's environment (pointers, automated checks, coding standards), not the code. Run it in the session it's looking back on, before you clear.

### Context hygiene

There are two boundaries, and only two: **`/clear` after `/to-tickets`**, and **`/clear` after each ticket's PR is open**. Everywhere else, stay in one context window: each phase needs the one before it as a **primary source**, not a summary of it. Side tasks (prototype, research, scouting, review) go to subagents and report back into the window.

The one exception is the **smart zone**: the window (~150k tokens on state-of-the-art models) within which the model still reasons sharply. If a session approaches it before a boundary, `/compact` with an instruction naming what the next step needs (`/compact we're about to write tickets from this spec`), and carry on.

## Routes off the main flow

- **Something's broken** → `diagnosing-bugs`. For the hard ones: the bug that resists a first glance, the intermittent flake, the regression between two known-good states. It builds a feedback loop that goes red on *this* bug before theorising, then fixes with a regression test held to `tdd`'s standard. If the real finding is that there's no good seam to lock the bug down, that's a job for `/improve-codebase-architecture`.
- **A huge, foggy effort, too big for one session** → `/wayfinder`. It charts a map of decision tickets and resolves them one per session, producing decisions, not deliverables. When the map clears, it joins the main flow at `/to-spec`. Save it for exactly that, never a well-scoped feature.
- **Loose ends from merged PRs** → `loose-ends`, run on demand or daily by a scheduled job. It files the follow-ups, unattended decisions and new terms that merged PRs left behind as one grilling ticket, which enters the main flow at `/grill-with-docs`. When its questions are separate small calls, answer them with `decision-deck` instead.
- **Codebase upkeep** → `/improve-codebase-architecture` surveys for deepening opportunities. Picking one generates an idea that enters the main flow at `/grill-with-docs`.
- **Agent upkeep** → `/mechanize`. When a skill or an automated agent job spends its tokens fetching, copying, or formatting, it moves that mechanical work into a pre-fetched brief or a bundled script, leaving the model the judgment and the writing. `/retro` looks at one session; `/mechanize` looks across a job's runs.

## Vocabulary underneath

Model-invoked references that the skills above pull in. Reach for them directly when the **words**, not the process, are the problem.

- **`domain-modeling`**: the project's domain language. Challenge a fuzzy term, resolve an overloaded word, record a hard-to-reverse decision as a DR.
- **`codebase-design`**: the deep-module vocabulary (module, interface, depth, seam, adapter, leverage, locality) for designing a module's shape. `/to-spec`, `/implement`, `tdd`, and `/improve-codebase-architecture` load it.
- **`verification`**: which kind of check fits a risk and when to run it, from types to canaries. `/implement`, `tdd`, and `/retro` load it.

## Standalone

Off the flow entirely, for when the situation calls for them.

- **`/grill-me`**: the same interview as `/grill-with-docs`, but saves nothing. Use it when there is no repo under the work.
- **`grilling`**: the interview primitive itself, run inside `/grill-me`, `/grill-with-docs`, `/triage`, `/wayfinder`, and `/improve-codebase-architecture`.
- **`decision-deck`**: when many decisions are waiting on you, a page with one per screen, a recommendation and a picture for each option, and answers to paste back.
- **`/to-questionnaire`**: when the blocker is in someone else's head, write them a questionnaire.
- **`wizard`**: an interactive script for steps only a human can take (credentials, dashboards, one-off cutovers).
- **`/wait-what`**: re-pitch a message that didn't land, in plain words and glossary terms.
- **`explain-diff-html`**: understand a code change, diff, branch, or PR through an interactive HTML page with diagrams and a quiz. Useful before reviewing or merging a pull request you didn't follow closely.
- **`explain-topic-html`**: understand a topic in one sitting, through the same kind of page.
- **`/teach`**: learn a concept over several sessions.
- **`writing-for-agents`**: the reference for writing skills, `AGENTS.md`, and other docs agents read.
- **`transcript-tally`**: numbers from agent transcripts (calls, time, stops, denials, cost) for comparing runs. `/retro` and `/mechanize` load it.
