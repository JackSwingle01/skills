## What it does

`explain-topic-html` explains one topic in depth as a single interactive HTML page: a concept, a theory, a system, a historical episode, or a body of ideas.

It doesn't stop at the tidy version. After building the intuition, the page shows where that intuition breaks, what the popular account gets wrong, and which parts are still disputed. The quiz then ends on **transfer** questions, which ask you to apply the idea to a case the page never covered.

## When to reach for it

Type `/explain-topic-html`, or the agent reaches for it automatically when you ask to understand something in depth.

| Your situation | Reach for |
| --- | --- |
| You want to understand one topic properly, in one sitting | `explain-topic-html` |
| You want to understand a specific diff, branch, or PR | [explain-diff-html](../../skills/engineering/explain-diff-html/SKILL.md) |
| You want to learn over many sessions, with lessons that build on each other | [teach](../../skills/productivity/teach/SKILL.md) |
| You need cited findings saved in the repo to base work on | [research](../../skills/engineering/research/SKILL.md) |

## The page

One long page with a table of contents:

- **Background** and **Fundamentals**: the wider landscape (skippable if you know it), then the prerequisites everything else depends on.
- **Intuition** and the substance: the essence with toy examples and diagrams, then the real derivation, mechanism, events, or argument.
- **Where intuitions break**: misconceptions, edge cases, and live disagreements.
- **Quiz**: five questions that ramp from easy to very hard.
- **Going deeper**: what to read or try next, with difficulty and priority.

## Common questions

**Where does the file go?**

To `/tmp` by default, with a filename that starts with the date. Many systems clear that folder, so name another one when you ask for a page you want to keep.

**Can I trust what it says?**

Treat it as a well-prepared introduction, not a source. The agent is told to check facts and contested claims where it can search and to mark what it couldn't check, but it can still be wrong. Follow the citations for anything you plan to rely on.

## It's working if

- You can say where the simple version of the idea stops being true.
- The last two quiz questions make you work something out; you can't find the answer by searching the page.
- Picking the longest, most careful-sounding quiz option doesn't get you a passing score.
- Disputed points name who disagrees and why.

## Where it fits

`explain-topic-html` is a reach-for-it-anytime standalone, outside the build flow.

- [teach](../../skills/productivity/teach/SKILL.md) is the longer commitment: it keeps a workspace and builds lessons over time, where this produces one finished page.
- [explain-diff-html](../../skills/engineering/explain-diff-html/SKILL.md) is the same kind of page for a code change.

[dev-flow](../../skills/engineering/dev-flow/SKILL.md) routes across the whole set when you are unsure which skill the situation wants.
