---
name: pull-request-readiness
description: >
  Get a pull request, or a stack of them, to mergeable. Use when splitting
  work into PRs or stacks, checking a PR is ready before marking it ready or
  requesting review, triaging bot and CI findings, or preparing the merge and
  deploy steps for the user.
---

# Pull Request Readiness

A PR is ready when a reviewer can approve it in one sitting and the user can
merge it with no step discovered afterward.

## Shape the PR list first

Write the PR list before coding, one purpose each, ordered so each merges
safely on its own. Keep behaviour-free refactors and dead-code removal
out of PRs that change behaviour; give each redesign, or reversal of an
earlier reviewed decision, its own PR. Changes to shared behaviour
(authentication, shared clients, retry strategy) never ride along with a
feature.

Before proposing a new PR, check whether an open PR covers the scope; fold a
follow-up into it only when it fits that PR's stated purpose.
Question size, including test size, and leave unrelated files alone; raise
pre-existing cross-cutting problems separately. Split for reviewability,
blast radius, and staged rollout.

## Keep branches and stacks correct

Merge into your branch only its base (in a stack, the branch below): never
another open PR's branch for its code, nor the default branch when the PR
targets another long-lived one. For a stack, a hotfix for unsafe live
behaviour, or another open PR's code, apply the [stack
rules](references/stacks.md).

## Make the body a contract

Wording follows the repository's template or a PR-writing skill. The body
states the PR's size, generated code counted separately, and justifies anything
new as "Copy the sibling first" in `challenge-every-guard` asks. When the
change alters a shared command, route, or helper, it names every caller,
workflow, and runbook that uses it and shows each still works. After a reviewer
has reviewed or approved, a "Since review" section lists the commits added
after the head they saw. Setup outside the code (env vars, secrets, flags,
service accounts) gets its own numbered list in body and report: name, where
set, who can set it, rollout timing, and whether it exists. When several people
or agent sessions share the branch, it names the one who pushes. After any
push, re-read the title and body against the new head and remove what is no
longer true. Check it renders on the host (On GitHub:
`gh api /markdown -f mode=gfm -F text=@body.md`); put literal angle-bracket
text in backticks.

## Check readiness

Run every check before marking a PR ready or requesting review:

- Synced with its own base branch.
- Full affected suites pass at the current head, new or extended tests fail
  without the fix, and CI shows the new specs ran; a broken stack base can
  skip them. A green CI run at that head counts: cite it, and run locally
  only what CI skips. When the best proof is blocked, use the next best you
  can reach, say so in the body, and add a post-deploy verification plan
  ([merge checklist](references/merge-checklist.md), Post-merge).
- A behaviour change with no visual diff still gets a live pass where PR
  previews exist; "no visual change" is not evidence. Check evidence against what
  reviewers ask for, not only the body's claims.
- Every CI check read, not only the summary. Some required checks do not
  re-run when the base changes; re-trigger them.
- Every bot comment since the PR opened is triaged against the code at the
  current head: apply a suggestion whose premise holds, that fixes something
  real, and adds no code. Decline with a file:line reason when the premise is
  wrong, an existing pattern already does it your way, or it adds code without
  a concrete case. Behaviour beyond the PR's goal (timeouts, retries, recovery)
  waits for counted real occurrences, then gets a follow-up; a defect in the
  changed code is fixed this round. An ask to remove, disable, or restrict what
  the PR ships is the user's decision.
- Every request from every reviewer round still holds at the current head,
  later cleanups included; earlier reviewers' lessons apply across the PR, not
  only at the commented line. Correctness findings are fixed by default; style
  suggestions stay the author's call. Leave a correctness finding as is only
  with evidence in its thread that it cannot occur, or that
  `challenge-every-guard` ("Triage each guarded case") settles it with no code,
  which also takes a known-limits line in the body. Approval bodies hide
  remarks, so read them too.
- Every review thread, bot threads included, is answered on every part of
  each finding (draft replies with "On pushback" in `pull-request-review`)
  and resolved where the host requires it. With many points, one summary
  comment maps each to its fixing commit.
- With feature flags, the "Flag checks" in the
  [merge checklist](references/merge-checklist.md) pass.
- Quality gates the repository uses: an independent review of the diff from a
  clean checkout, the `challenge-every-guard` "Clean before review" pass, and
  lint scoped to the diff against the PR base (without one, some linters check
  only uncommitted changes).

Read the merge box after every push: a push or a base merge can drop an
approval, and some required approvals or checks appear nowhere else. Read each
reviewer's current state, not only threads: a "changes requested" review blocks
even when every thread is resolved, bots included, so re-request a stale bot
review after the fix. Once green, mark ready promptly; marking
ready and requesting review stay the user's call unless delegated.

A PR that waits on a dependency, a proof, or another PR still opens ready,
with "Merge after: <what>" in the body, and every status lists what it waits
for. Draft and hold rules are in the
[merge checklist](references/merge-checklist.md) ("Draft and hold").

## Hand over the merge checklist up front

Before the user merges, give the complete
[merge checklist](references/merge-checklist.md) for each PR in one message.
Report per PR: purpose, stack position, each readiness check's result, and open
items with owners.
