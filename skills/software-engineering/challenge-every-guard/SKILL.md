---
name: challenge-every-guard
description: >
  Size defensive code to evidence and fit a change to the codebase it lands in.
  Use when a change adds guards, retries, locks, fallbacks, validation, or new
  abstractions, or a review or bot finding asks for one of these or a test; when
  review rounds keep adding mechanism or a PR outgrows its feature; or when
  reviewing a backend change to services, jobs, events, or queries.
---

# Challenge Every Guard

Every guard is a claim that a failure happens. Keep the guards evidence
supports, place them where the sibling code places them, and delete the rest.

## Copy the sibling first

For every file the change touches, read enough existing files of the same kind
to see the majority shape, and match it: naming and placement, imports, test
setup, fakes and fixtures, assertions, errors and logging, wiring, helpers.
When files disagree, follow the majority and name the minority drift instead
of copying it. Cite the line behind any convention you claim.

Prefer the platform's native option or a library the repository already uses
over hand-rolled code. A service gets the security mechanisms its siblings
have; adding or removing one is the owner's decision, not a side effect of
the change.

Before adding a route, queue, worker, auth scheme, state machine, or config
mechanism, search for one already doing the job, middleware and environment
toggles included. A second one beside it, like copied code, is a finding:
extend the original. "Defense in depth", "robustness", "a reviewer asked",
"future providers", or a pre-existing failure do not justify it. Justify
anything else new in the PR body (a dependency, an abstraction, an interface
with one implementation, test infrastructure, a new service) or leave it out.
Add no configuration, flag, or placeholder for a feature that does not exist
yet, and no flag attribute, log field, header, or config key that nothing
reads: name its reader, or leave it out and say so even when the task asked for
it.

## Triage each guarded case

Name the state each guard defends against, then place it in one tier with
evidence: production data, logs, the owner's invariants, or the code path
that reaches it.

| Tier | Evidence | Code |
| --- | --- | --- |
| **impossible** | No production path produces the state | None. Remove the branch and its test |
| **rare** | Reachable but seldom, with a human able to respond | One early guard at the entry point with a named error, or a step in the written procedure, or an alert. Keep it off the main path |
| **real** | Observed, or certain under normal load | Main path, in the sibling's shape |
| **unknown** | Not yet established | Say so and ask. Build nothing until it is settled |

Security and trust-boundary checks stay whatever their tier. Remove a branch
as **impossible** only when neither untrusted input nor a future caller can
reach it; input any authorized publisher or caller can send counts as
production input, even when only a forged or malformed message produces it.

A case that needs an unlikely chain of events in normal use (a service far
slower than usual at the exact moment two runs overlap, an admin undoing their
own setup mid-run) gets no code, like an **impossible** one, and at most one
known-limits line if a reviewer raised it. That holds only when the outcome
is tolerable: a case that would leave real users with wrong data, locked
out, or visibly broken is **real** and gates launch, however rare.

Before claiming a guard or fix covers a flow, run the
[coverage claim](references/backend-change-checklist.md#coverage-claims) list.

Risks a person decides (confirmation, routing, timing, undo) belong in the
written steps for running the operation (docs, a checklist, or the PR's
merge steps), not in code. Code keeps guards for failures with no human in
the loop: unreachable dependencies, concurrency, data loss. Whether rollback
is coded or written down is the owner's decision.

## Shape what survives

- **Check the plain write first.** When every writer derives the value from
  the current source of truth, an idempotent write converges under
  last-write-wins; it needs no lock and no "already done" check.
- **Guard at the boundary, trust inside.** Validate where data enters, in a dry
  run or the UI where one exists; inner functions take it as given.
- **Owner invariants are given.** A data bug in another team's system is theirs
  to fix at the source, never yours to work around. Let that service reject
  invalid input and treat the rejection as that item failing instead of copying
  its validator; a ported validator needs proof it matches. Drop a guard the
  owner asked for in review only with their agreement.
- **Reshape when a review round adds mechanism.** Two fixes failing on the
  same assumption mean the assumption is wrong; find it before adding a third.

## Removals and swaps

Before refactoring, removing a guard or test, replacing a tool, library, or
build step, or optimizing, apply the
[removal and swap checks](references/removals-and-swaps.md).

## Clean before review

Remove hunks the PR's purpose does not need, comments that restate the code,
try/catch around code that cannot throw or whose error the caller already
handles, casts that silence the type checker, nesting deeper than the
sibling's, exports and options no caller uses, single-use helpers that add only
indirection, functions that only forward, and the same wrap, convert, or guard
repeated at call sites (do it once in the callee). Cite the caller count or
sibling for each.

## Backend changes

When the change touches services, background jobs, events, queries, or
scripts, apply the [backend change checklist](references/backend-change-checklist.md),
tiering each failure class by evidence.

## Report

Done when every guard in the diff, kept or removed, appears in the report
with its tier and the evidence for it. List **unknown** cases as open
questions for the owner, and name any convention drift you followed or
declined to copy.
