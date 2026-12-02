---
"agustinusnathaniel-skills": minor
---

`pull-request-readiness` reads each reviewer's current state (a "changes requested" review blocks even with every thread resolved; re-request a stale bot review), gives bot suggestions a test (apply when the premise holds, it fixes something real, and it adds no code; otherwise decline with a file:line reason; never defer a valid finding), and falls back to the next best proof with a post-deploy verification plan when the best is blocked; its draft and hotfix rules moved into references. `pull-request-review` requires each assumption about another service to cite that service's code or be marked unverified, and never reports a defect on one alone. CI now caps each `SKILL.md` at 1,000 words.
