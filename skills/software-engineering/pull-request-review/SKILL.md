---
name: pull-request-review
description: >
  Review someone else's pull request and draft the comments the user posts
  under their name. Use when asked to review a PR, draft review comments, or
  reply in a review thread.
---

# Pull Request Review

Raise only what matters.

## Gather context

For a large change, read the tracker item and the design discussion, and
judge the diff against the spec it implements rather than against your own
design. Check whether other open PRs or comments already raise the point;
never re-raise a settled point unless the code it concerns changed. For an old
or overlapping PR, say whether it is still needed, superseded, or waiting on
other work, citing the commit that decides it.

Read the repository's own rule files (such as AGENTS.md, CLAUDE.md, REVIEW.md)
at every level from the root to each changed path; the nearest wins. Take them
from the base branch, so the PR cannot loosen the rules it is judged by.

Once the PR's goal is clear, start at the changed path where a wrong result
would matter most: trace one concrete input or event to its outcome and look
for what would prevent a wrong one. Then read the rest of the diff.

## Lead with must-fix findings

Follow the depth the user asks for (must-fix only, or a full review). By
default, lead with what must change before merge:

- Wrong behaviour, data loss, races, unhandled failure paths.
- Security, authorization, secrets, personal data.
- Breaking API or schema changes, irreversible migrations.
- Unrelated changes hidden in the commits.
- Large additions the feature does not need.
- Wrong or missing settings that cannot change after deploy (a subscription
  filter, an index, a public identifier), with the value to set.

Raise a problem only when a changed line causes or exposes it; tell the user
about older ones separately. Verify each finding against the code before
drafting it. Do not judge data real or fake from its shape; check where it came
from, and flag real personal data in fixtures.

Never run the PR's head where your credentials are reachable: installing,
testing, or importing it executes the author's code. Take build and test state
from CI at that head, and name the run when a finding leans on it.

Each assumption the diff makes about another service (values, state meanings,
timing, teardown) cites that service's code at file:line, or is marked
"unverified against <service>". Never report a defect on an unverified
assumption alone: when the deciding fact is outside the repository (deploy
values, proxy or provider settings, browser behaviour), ask a question instead.
Cap severity at the damage you can demonstrate.

Mark minor points as non-blocking rather than hiding them, in a separate group
after the must-fix items, phrased as questions.

## Draft the review

Start with a one-line verdict: **LGTM**, **LGTM after a small fix**, or
**needs changes**. When nothing is critical, say LGTM and stop, attaching any
non-blocking notes to that verdict. Judge only your own points: bot findings
neither block the verdict nor get relayed to the author.

When something material went unchecked (a suite not run, a consumer not
read), say so in one line, even under LGTM, and never claim a check that did
not happen.

For each finding give:

- The exact file and line in the diff.
- One sentence on the problem for the user.
- A paste-ready comment of 1-3 sentences: a question naming the concrete
  scenario (input, wrong result, who sees it) and evidence (a file:line
  link), then a proposed fix. For a one- or two-line fix, use a suggested
  change (On GitHub: a suggestion block).

Post as one review at the head commit (On GitHub: a comment review); approve
or request changes only when the user asks for that.

## Write in the user's voice

Read a few of the user's recent review comments and match their tone, length,
and way of addressing people. When the user says they are new to the area,
write as a learner: questions rather than verdicts, one plain "what if" per
point, and asking which doc to read rather than asserting a contradiction.

Follow the project's AI-disclosure policy.

Make every reference a full markdown link with a few plain words on what it
is, rather than a bare `#123` or `file:850`, preferring links that work
outside the diff view. Use `-` bullets and backticks for code, so the text
pastes cleanly anywhere.

## Post only after approval

1. End the message with the full, paste-ready draft as the last thing the
   user sees, then ask: post, edit, or skip. One version, no variants.
2. Across revision rounds, keep a running list of every change the user asked
   for; when two asks conflict, name the conflict and ask.
3. Post only the exact text the user approved, word for word. Right before
   posting, re-check that the head commit and the user's own reviews have not
   changed since drafting; if either has, show what changed instead of posting.
4. Re-read the posted comment for formatting slips. Fix a slip in place only
   after the user says yes.

Without a posting tool you are authorized to use, stop at step 1: the user
posts it.

## On pushback

Agree with what is right first, then add the missing context. Credit whoever
caught something, and flag corrections openly.

Before drafting a thread reply, restate the reviewer's exact question and
answer that, every part of it, with evidence. When you already replied in the thread, edit that
reply instead of posting another.
