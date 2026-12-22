# Engineering

Skills I use daily for code work.

## User-invoked

Reachable only when you type them (Claude Code: `disable-model-invocation: true`; Codex: `policy.allow_implicit_invocation: false` in `agents/openai.yaml`).

- **[dev-flow](./dev-flow/SKILL.md)**: Walk through the flow from idea to pull request one step at a time: it reads where the work is from the repo, names the next skill, and says whether to continue, clear, or compact first.
- **[grill-with-docs](./grill-with-docs/SKILL.md)**: Grilling session that also builds your project's domain model, sharpening terminology and updating `GLOSSARY.md` and DRs inline.
- **[triage](./triage/SKILL.md)**: Verify an incoming issue, or a ticket someone else wrote, fill any gaps, and route it to the next step.
- **[improve-codebase-architecture](./improve-codebase-architecture/SKILL.md)**: Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick.
- **[to-spec](./to-spec/SKILL.md)**: Turn the current conversation into a spec, saved as a dated file in the repo.
- **[to-tickets](./to-tickets/SKILL.md)**: Break any plan, spec, or conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published in the repo's ticket conventions.
- **[wayfinder](./wayfinder/SKILL.md)**: Plan a huge chunk of work (more than one agent session can hold) as a shared map of decision tickets on the issue tracker, resolved one at a time until the way to the destination is clear.
- **[retro](./retro/SKILL.md)**: Suggest improvements to the coding agent's environment (navigation, automated checks, coding standards, steering files, tooling) after a session, most severe first.
- **[mechanize](./mechanize/SKILL.md)**: Audit a skill or automated agent job for mechanical work (fetching, copying, counting, formatting) the model does that code should do, using a tally of its runs' tool calls, and propose moving each step into code.

## Model-invoked

Model- or user-reachable (rich trigger phrasing so the model can reach for them).

- **[implement](./implement/SKILL.md)**: Build the work described by a spec or set of tickets: scout and design the change, drive `/tdd` at pre-agreed seams, close out with `/code-review`, and open the pull request. A parent agent can hand it to a subagent.
- **[prototype](./prototype/SKILL.md)**: Build a throwaway prototype to answer a design question: a single shareable HTML file for state/logic, or several toggleable UI variations.

- **[diagnosing-bugs](./diagnosing-bugs/SKILL.md)**: Disciplined diagnosis loop for hard bugs and performance regressions: build a feedback loop that goes red on this bug → minimise → hypothesise → instrument → fix → regression-test.
- **[research](./research/SKILL.md)**: Investigate a question against high-trust primary sources and capture the findings as a cited Markdown file in the repo, run as a background agent.
- **[tdd](./tdd/SKILL.md)**: Test-driven development with a red-green-refactor loop. Builds features or fixes bugs one vertical slice at a time.
- **[domain-modeling](./domain-modeling/SKILL.md)**: Actively build and sharpen a project's domain model by challenging terms, stress-testing with scenarios, and updating `GLOSSARY.md` and DRs inline.
- **[codebase-design](./codebase-design/SKILL.md)**: Shared discipline and vocabulary for designing deep modules: small interfaces, clean seams, testable through the interface.
- **[code-review](./code-review/SKILL.md)**: Two-axis review of the diff since a fixed point: **Standards** (does it follow the repo's coding standards, plus a Fowler smell baseline?) and **Spec** (does it faithfully implement the originating issue/spec?), run as parallel sub-agents.
- **[pr](./pr/SKILL.md)**: The shape a pull request body should take: a summary as the smallest visual that makes the change clear, before/after evidence that it works, and a merge-danger call (one-way or two-way door, plus blast radius).
- **[explain-diff-html](./explain-diff-html/SKILL.md)**: Explain a code change, diff, branch, or PR as one self-contained, interactive HTML page: background, intuition with diagrams, a code walkthrough, and a five-question quiz to check you understood it.
- **[wizard](./wizard/SKILL.md)**: Generate an interactive bash wizard that walks a human through steps only they can perform: provisioning infrastructure, setting up credentials or CI secrets, walking an unfamiliar third-party dashboard, or running a one-off migration or cutover.
- **[verification](./verification/SKILL.md)**: Choose checks by the failure they catch and run them at the right cadence: a table of techniques across pre-production, deploy, release, and post-release, each with when to create it, when to run it, its costs, and its payoff.
- **[loose-ends](./loose-ends/SKILL.md)**: Sweep merged pull requests for loose ends (untracked follow-ups, decisions an agent made without a person, new or undefined terms) and file them as one grilling ticket, on demand or from a scheduled job.
- **[work-log](./work-log/SKILL.md)**: Keep a per-ticket log, outside git, of the hypothesis made before any code and each revision and follow-up as it happens, so review, the PR body, and retros read what changed and why.
- **[transcript-tally](./transcript-tally/SKILL.md)**: Tally agent transcripts into numbers (tool calls by shape, time split between tools, the model and a person, stops, permission denials, tokens and cost) for `/retro` and `/mechanize`.
