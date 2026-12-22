---
name: explain-topic-html
description: Use when the user wants to genuinely understand a concept, theory, system, historical episode, or body of ideas rather than get a quick answer, as in 'explain X', 'teach me X', 'what's the intuition behind X', 'deep dive on X'. Produces HTML output. For a specific code change, diff, or PR, use explain-diff-html instead.
metadata:
  credits:
    skill: explain-diff-html
    author: Geoffrey Litt
    url: "https://gist.github.com/geoffreylitt/a29df1b5f9865506e8952488eac3d524"
---

# Explain Topic

Teach the reader a topic in depth, as one self-contained HTML page.

## Steps

1. **Pin the topic.** Settle what is in scope. If the request is broad, take the reading most useful to this user and state it on the page.
2. **Explore the territory**: the history, the adjacent ideas, the machinery the topic is built on, the forces that produced it, and who disputes it. Check dates, figures, quotations, and contested claims against sources where you can search, and cite them. Mark what you couldn't check.
3. **Find the narrative.** Settle the essence in a sentence or two, the prerequisites it rests on, and the places where that simple version fails, before writing HTML.
4. **Write the page**, following the sections below.
5. **Check it in a browser.** Every quiz option gives feedback when clicked, notation renders, code blocks keep their line breaks, and the layout holds at phone width. If no browser is available, check the source and say so in the handoff.
6. **Hand off** the file's absolute path, the scope you chose, and anything you couldn't check.

## The page

One continuous page: a title, a short summary, a table of contents, then these sections in order.

- **Background**: the wider landscape the topic sits in, deep enough for a beginner and marked as skippable for a reader who knows it.
- **Fundamentals**: the narrower prerequisites specific to this topic, the things that have to land or nothing afterward will. This is where the real work of the explanation happens, so give it room.
- **Intuition**: the essence, before the full detail. Work through concrete examples with toy data, and lean on diagrams.
- **Substance**: the actual material, whether that is a derivation, a mechanism, a sequence of events, or an argument. Give the section a title that fits it, and order it so each part prepares the next.
- **Where intuitions break**: misconceptions, edge cases, the gap between the pop version and the real one, and the points where the Intuition section's mental model stops working. Say where the topic is contested: who disagrees, on what grounds, and which parts are settled or live. Strip the framing off the standard presentation and show what is load-bearing underneath.
- **Quiz**: five multiple-choice questions, following the rules below.
- **Going deeper**: books, papers, lectures, experiments, problems, and concepts that build on this one. For each, say what it is good for, roughly how hard it is, and whether to read it next or eventually. List only works you are sure exist.

Write classic-style prose in the manner of Martin Kleppmann: plain, engaging, each section leading into the next. Define jargon at first use. Put key definitions and the edge cases that matter in callouts.

## Diagrams

Choose two or three diagram patterns and reuse them, so the reader learns to read each one once: a before/after pair, a state-over-time strip, a map of components or influences, a table of toy data. Build them from HTML and CSS, label the arrows, put example values on anything that moves, and caption each one.

## Quiz

The quiz tells the reader whether they understood, so someone who skimmed should fail it.

- Ramp the difficulty: easy, medium, medium, hard, very hard. The first two or three may check recall. The last two are **transfer** questions: the reader applies the material to a case the page never spells out.
- Reward understanding over recognition. If matching a phrase from the page is enough to answer, rewrite the question.
- Build each distractor from a mistake a real learner of this topic makes. The misconceptions in "Where intuitions break" are a good source.
- Write options as **lookalikes**: the same length, grammar, specificity, and confidence. The usual tell is a correct answer that is longer and more carefully qualified. Count characters with a script: the correct option is the longest in at most two of the five questions. Fix a failure by trimming the correct option or making a distractor more specific.
- Give every option its own `why`. For a wrong one, name the misconception and say what contradicts it. Refer to options by content, since their positions change on each load.

Inline [`quiz.js`](quiz.js) unchanged for the interaction. It takes the questions as a `QUIZ` array, shuffles the options, and spreads the correct answers across positions. It renders plain text, so write any notation in the quiz with Unicode. Style its `quiz-card`, `quiz-option`, `quiz-feedback`, `correct`, and `incorrect` classes.

## The file

- Save it outside any repo as `YYYY-MM-DD-explanation-<slug>.html`, dated today, in the folder the user names or else `/tmp`.
- Inline all CSS and JavaScript, and use system fonts. The one exception is KaTeX or MathJax from a CDN, for notation beyond the trivial.
- Put code in `<pre><code>` with `white-space: pre` or `pre-wrap` in the CSS, and HTML-escape it.
- Make it readable on a phone, with visible focus states, sufficient contrast, and meaning that never rests on colour alone.
