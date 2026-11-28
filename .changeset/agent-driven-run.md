---
"skills": minor
---

**`verification`** gains two pre-production rows that are not tests: an **agent-driven run** (drive the changed surface by the repo's verify steps, capture what it shows, probe once off the happy path, report PASS, FAIL, BLOCKED or SKIP, and never rerun the suite) and **human review** (a link and steps with the user present, evidence and a "what to judge" line in the PR when headless). Its definitions now point validation at the product rather than the spec, and the Acceptance row verifies a criterion as written. **`implement`** checks each acceptance criterion with those two rows instead of an unspecified end-to-end validation. **`pr`** ranks an agent-driven run above a test result in Evidence and adds a **Judge:** line.
