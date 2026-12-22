---
name: decision-deck
description: Turn a pile of open questions into a clickable page the user answers in about 30 seconds each, with a picture per option and answers to paste back. Use when several decisions wait on the user (a loose-ends or needs-input ticket, review findings, a grilling round they want as a page), or when the user asks for a decision deck.
---

A **decision deck** is one HTML page that puts each decision on its own screen, for a reader who has been away and remembers none of it. They pick, note or push back, then paste the answers to you.

The reader's time is the budget, and so is their wait: hand the deck over within minutes. A check that would hold it up runs in the background, or becomes a quick estimate, or is asked about first. Until its result is in, the deck says "not measured".

## 1. Sort

Read every item at its source and check it is still open: piles go stale, so look at the current code, newer changes and tickets, and decision records. Then give each one a home:

- **Question**: people who know the project could reasonably choose differently, and the choice changes what gets built or what users meet.
- **Routine**: easy to undo, already answered by the user, or settled by a check. You will do it unless they hold it. "Leave it as it is" and "file a ticket" count.
- **Dropped**: already done, out of date or a duplicate. It goes on the page as one line with the reason, so they can contest it.
- **Later**: a question that did not fit this deck.

Merge questions with one cause. A deck runs to about five questions; with more, take the ones that block the most. A routine list runs to about ten; join items of one kind into one.

Done when every item has a home, and you have the count of each.

## 2. Research

Find what each question needs: how things work today, with a real number or example; who raised it, when and in which change; what that change was for, and why this was left; the exact words of any rule, spec or earlier decision, above all one the user made.

Read a handful of items yourself. For more, send one subagent, started with a fresh context window and on a lighter model if there is one, the whole batch and this list. With no subagent to send, research the questions and give routine items a quick look.

Then check the claims your recommendation stands on at their source yourself. A claim you could not check is marked as such on the page.

Done when each question has its facts, or a stated gap.

## 3. Write

Write the content as JSON in the shape of [`scripts/example.json`](scripts/example.json). The script owns the page; you write only content.

- **`title`**: a question about what happens to the people who use the thing, in words they would use. "When a customer sends something back, when do they get their money?" asks; "Refund trigger: scan event vs receipt?" is a note to yourself.
- **`now`**: what happens today and why it matters, with the number that shows it.
- **`options`**: two or three, four at most, one recommended. The title is the answer. `why` is what they gain, `catch` is the honest cost. Together the options cover leaving it alone when that is a real choice.
- **`picture`**: the outcome of that option, drawn the same way across the question so the difference is what they see. One of these, and a `caption`:

  | Key | Shows | Each entry |
  | --- | --- | --- |
  | `order` | what comes first, or what share each gets | `label`, `size` (relative width), `mark` |
  | `bars` | amounts | `label`, `value`, `text` (the value in words), `line` (a target, or today), `mark` |
  | `steps` | when something happens | `label`, `mark` |
  | `compare` | two texts side by side | `label`, `text` |
  | `html` | a mock-up or SVG of your own | a string, not a list |

  `mark: true` highlights an entry.
- **`followups`**: what they would ask next, answered. "Don't we already do that?" is the usual one.
- **`background`**: who, when, which change, its goal, and the rule quoted with a link. Where the user decided this before, say so here and in `now`, and say what has changed since.
- **`routine`**: `title` says what you will do and `why` says what the thing is and what the reader would notice. A reader who has never opened the code should understand both.
- **`dropped`**: `title` and `why`, for each dropped item.

Explain a project term the first time a page uses it, or use a plain word. Each page stands alone. Text takes `**bold**`, `` `code` `` and `[links](https://...)`; `picture.html` is raw, so put only your own markup there.

Done when each page passes a cold read: someone new to the project could say what is being asked, what each option changes and why you recommend yours.

## 4. Build and hand over

```bash
node <this skill's folder>/scripts/build.mjs deck.json deck.html
```

It refuses a deck with a missing part and names it. Look at the page once, at desktop and phone width, if you can take a screenshot (of the window, since a full-page shot draws the bottom bar across the middle). Give the user the page the way your harness shows HTML, private to them, or as the file's path. Say in a line how many questions, routine and dropped items it holds, what is left for later, and what is still running.

A second deck on the same topic gets a new `id`, since answers are saved in the browser under it.

## 5. Act on the answers

The pasted answers are the user's decisions. In this order:

1. Answer what they asked in a note or a chip, briefly, in the chat.
2. For "The question is unclear" and unclear holds, say what the thing is in plain words and what changes, then ask again.
3. Correct anything the deck told them that a later check proved wrong, before acting on a pick that relied on it.
4. Carry out the picks and the routine items by the repo's own rules for changes and tickets. Held items stay as they are.

Done when every answer is acted on, answered, or listed as waiting and on what.
