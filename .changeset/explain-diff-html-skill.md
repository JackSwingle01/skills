---
"skills": minor
---

New model-invoked **`explain-diff-html`** skill. It explains a code change, diff, branch, or PR as one self-contained HTML page: background on the existing system, the intuition behind the change with diagrams and toy data, a walkthrough of the code, and a five-question interactive quiz that ramps from easy to very hard and ends on two questions about cases the page doesn't spell out. A bundled `quiz.js` shuffles the options and spreads the correct answers across positions, and the skill holds the options to similar length and specificity, so the answer can't be guessed from its shape. The page is saved outside the repo with a dated filename. Based on Geoffrey Litt's prompt of the same name. **`dev-flow`** routes to it.
