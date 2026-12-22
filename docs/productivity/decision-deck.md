## What it does

`decision-deck` turns a pile of open questions into one HTML page with a decision per screen. Each screen says how things work today, draws what every option would change, recommends one, and takes your pick or your own words. The last screen collects the answers as text to paste back to the agent.

It is written for someone who has been away. A page assumes you remember nothing, asks about what happens rather than how the code does it, and keeps the history and quoted rules folded underneath.

## When to reach for it

Type `/decision-deck`, or the agent reaches for it automatically when a task fits.

Reach for it when several decisions are waiting on you and each is small enough to settle alone. Which skill you want depends on the questions:

| The questions are | Reach for |
| --- | --- |
| Many, separate, already raised | `decision-deck` |
| Not known yet, each depending on the last answer | [grilling](../../skills/productivity/grilling/SKILL.md) |
| For someone else to answer | [to-questionnaire](../../skills/productivity/to-questionnaire/SKILL.md) |
| One, needing something you can try | [prototype](../../skills/engineering/prototype/SKILL.md) |

## Sorted before it is asked

Most of a pile isn't a decision. The agent sorts it first: **questions** get a screen, **routine** items go on one list that happens unless you hold something, and finished or duplicate items are dropped, listed under a fold so you can bring one back. A real ticket of thirteen items came down to four questions; nearly everything else was routine.

## Quick to answer, quick to arrive

Waiting for the deck costs you as much as reading it. Long checks run in the background while you answer, and a page says "not measured" until the result is in. A later result that changes a recommendation comes back to you before the agent acts on it.

## Common questions

**What if I don't understand a question?**
Press "The question is unclear", or write a note. The agent explains the thing in plain words and asks again. Two more buttons ask for numbers or for the source to be quoted.

**Do I have to answer everything?**
No. The copied text marks open questions as "No pick". Routine items count as approved unless you hold them, so skim that page.

**Where are my answers kept?**
In your browser, under the deck's id, until you clear them. Nothing is sent anywhere: you copy the text and paste it back.

**Can a grilling session use it?**
Yes, one round at a time, if you ask for it. Grilling itself stays plain chat, because its questions depend on each other and want open answers.

## It's working if

- You answer most screens without opening the folded parts or asking the agent anything.
- Every question is about something you would notice, not about a name in the code.
- You sometimes pick against the recommendation, and the page gave you the reason to.
- Nothing on the routine page makes you stop and wonder what it is.

## Where it fits

A reach-for-it-anytime standalone. It pairs most often with [loose-ends](../../skills/engineering/loose-ends/SKILL.md), because the ticket that skill files is a pile of small decisions, and with [grilling](../../skills/productivity/grilling/SKILL.md), which finds the questions a deck then asks. When you're unsure which skill fits, [dev-flow](../../skills/engineering/dev-flow/SKILL.md) routes you.
