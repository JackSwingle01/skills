---
name: explain-diff-html
description: Use when the user asks for a rich explanation of a code change, diff, branch, or PR. Produces HTML output.
metadata:
  credits:
    skill: explain-diff-html
    author: Geoffrey Litt
    url: "https://gist.github.com/geoffreylitt/a29df1b5f9865506e8952488eac3d524"
---

# Explain Diff

Teach the reader how a code change works, as one self-contained HTML page.

## Steps

1. **Pin the change.** Resolve what the user named to an exact diff. If they named nothing, take the most likely change from context and state that assumption on the page.
2. **Trace it.** Read the callers, tests, config, data models, and docs around the diff until you can follow one concrete input through the old path and the new one. Take behaviour from code and tests. Where the reason for a change is your inference, the page says so.
3. **Find the narrative.** Settle five things before writing HTML: the problem that prompted the change, how the system behaved before, the smallest mental model of the new behaviour, how the code realises that model, and the edge cases and trade-offs that follow.
4. **Write the page**, following the sections below.
5. **Check it in a browser.** Every quiz option gives feedback when clicked, code blocks keep their line breaks, the layout holds at phone width, and the page makes no network requests. If no browser is available, check the source and say so in the handoff.
6. **Hand off** the file's absolute path, what you read, and any assumption or check you couldn't make.

## The page

One continuous page: a title, a short summary, a table of contents, then four sections in this order.

- **Background**: the existing system, as far as this change needs it. Open with a primer for a newcomer, marked as skippable, then narrow to the components and prior behaviour the change touches.
- **Intuition**: the essence of the change, before any implementation detail. Work through toy inputs and outputs, old beside new where the contrast helps.
- **Code**: the changes grouped by concept and ordered by execution or dependency, with file and line references. Show the excerpts that carry the idea.
- **Quiz**: five multiple-choice questions, following the rules below.

Write classic-style prose in the manner of Martin Kleppmann: plain, engaging, each section leading into the next. Define jargon at first use. Put definitions, invariants, and edge cases that matter in callouts.

## Diagrams

Choose two or three diagram patterns and reuse them, so the reader learns to read each one once: a data-flow diagram, before/after panels, a simplified mock of the UI, a table of toy data. Build them from HTML and CSS, label the arrows, put example values on anything that moves, and caption each one.

## Quiz

The quiz tells the reader whether they understood, so someone who skimmed should fail it.

- Ramp the difficulty: easy, medium, medium, hard, very hard. The last two are **transfer** questions: the reader applies the change to an input, caller, or failure the page never spells out, and can work out the answer from what it does explain.
- Ask what happens, why, or what would break: behaviour, causes, contracts, edge cases, trade-offs. An answer that can be matched to a phrase on the page tests search, not understanding.
- Build each distractor from a mistake a real reader of this change could make, such as assuming the old behaviour still holds.
- Write options as **lookalikes**: the same length, grammar, specificity, and confidence. The usual tell is a correct answer that is longer and more carefully qualified. Count characters with a script: the correct option is the longest in at most two of the five questions. Fix a failure by trimming the correct option or making a distractor more specific.
- Give every option its own `why`. For a wrong one, name the misconception and point to the behaviour that contradicts it. Refer to options by content, since their positions change on each load.

Inline [`quiz.js`](quiz.js) unchanged for the interaction. It takes the questions as a `QUIZ` array, shuffles the options, and spreads the correct answers across positions. Style its `quiz-card`, `quiz-option`, `quiz-feedback`, `correct`, and `incorrect` classes.

## The file

- Save it outside the repo as `YYYY-MM-DD-explanation-<slug>.html`, dated today, in the folder the user names or else `/tmp`.
- Inline all CSS and JavaScript, and use system fonts.
- Put code in `<pre><code>` with `white-space: pre` or `pre-wrap` in the CSS, and HTML-escape everything taken from the source.
- Make it readable on a phone, with visible focus states, sufficient contrast, and meaning that never rests on colour alone.
