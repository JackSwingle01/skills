## What it does

`explain-diff-html` turns a code change into a single interactive HTML page that teaches you what changed and why. It covers the system the change lands in, the core idea, the code itself, and ends with a quiz.

It explains the change without judging it. The page is written to build your **understanding**, so it starts from the surrounding system instead of the diff, and the quiz tells you whether the understanding took.

## When to reach for it

Type `/explain-diff-html`, or the agent reaches for it automatically when you ask for a rich explanation of a change.

| Your situation | Reach for |
| --- | --- |
| You need to understand a diff, branch, or PR you didn't write or didn't follow closely | `explain-diff-html` |
| You want problems found in the diff | [code-review](../../skills/engineering/code-review/SKILL.md) |
| You want a short body a reviewer can scan | [pr](../../skills/engineering/pr/SKILL.md) |
| You want to understand a topic, not a change | [explain-topic-html](../../skills/productivity/explain-topic-html/SKILL.md) |
| You want to learn a topic over several sessions | [teach](../../skills/productivity/teach/SKILL.md) |

## The page

One long page with a table of contents, in four sections:

- **Background**: the existing system, first broadly for a newcomer (skip it if you know the code), then narrowed to what this change touches.
- **Intuition**: the essence of the change, with concrete toy data and diagrams.
- **Code**: a high-level walkthrough, grouped in the order that makes sense to read, not the order of the files.
- **Quiz**: five multiple-choice questions with feedback on each answer, ramping from easy to very hard. The last two are **transfer** questions: they apply the change to a case the page doesn't spell out. Options are written as **lookalikes** and shuffled each time the page loads, so neither length nor position gives the answer away.

## Common questions

**Where does the file go?**

Outside the repo, so it never lands in version control, with a filename that starts with the date so explanations sort by time. The default folder is `/tmp`, which many systems clear, so name another folder when you ask for a page you want to keep.

**Does it replace a code review?**

No. The page explains what the change does and can be wrong about it, like any generated explanation. Use it to get to the point where you can review the change yourself.

## It's working if

- You can explain the change to someone else after the Intuition section, before reading any code.
- The diagrams show example data moving through the system, not only labelled boxes.
- Picking the longest, most careful-sounding quiz option doesn't get you a passing score.
- Getting a quiz question wrong sends you back to a part of the change you had skimmed.
- The page opens on its own in a browser, and `git status` in the repo stays clean.

## Where it fits

`explain-diff-html` is a reach-for-it-anytime standalone. It is most useful once a change exists and before you review or merge it, especially when an agent wrote it.

- [code-review](../../skills/engineering/code-review/SKILL.md) looks for faults in the same diff; this page gives you the understanding to weigh its findings.
- [pr](../../skills/engineering/pr/SKILL.md) gives a reviewer the short version; this is the long one.

[dev-flow](../../skills/engineering/dev-flow/SKILL.md) routes across the whole set when you are unsure which skill the situation wants.
