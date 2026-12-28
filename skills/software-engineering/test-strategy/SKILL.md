---
name: test-strategy
description: >
  Choose what to test or verify for a change, and at which boundary. Use when
  reproducing a bug before fixing it, choosing unit, integration, or
  end-to-end coverage, judging whether existing tests earn their keep,
  measuring a performance change, or changing prompts, schemas, or model
  settings.
---

# Test Strategy

Choose the smallest test boundary that proves the observable behavior at risk.
Name that behavior and its invariant first, and test only cases that expose a
real gap at the boundary. When a failure crosses system boundaries or only the
assembled product can expose it, prefer end-to-end coverage over many unit
tests, weighing its runtime and flakiness: make the run repeatable and record
its setup, action, expected result, and artifact location.

## Fail first

Before patching a bug, reproduce it with the cheapest failing check at the
smallest boundary that shows it, run at the current head. When it does not
reproduce, report the evidence you gathered rather than patching on a guess;
if the user still wants a defensive fix, make it and label it unverified.
Keep the reproduction as a regression test unless an existing test already
pins the behavior.

For new behavior, when practical, run the smallest meaningful check before
the change to confirm it can expose the failure, then implement and rerun it
with the relevant existing verification. If a check cannot fail before the
behavior exists, verify the observable result afterwards.

## Prove behavior at the real boundary

Verify where the user observes the result: the built or published artifact,
the real host or service, the rendered UI. A wrapper, helper, or mocked next
hop passing proves only that piece. Prove each behavior the change relies on
where it happens:

- A parameter reaches the server; a client library can drop it.
- A wrapper throws; some return a failure result instead.
- A library applies new config to existing resources, not only new ones.
- An event or broadcast fix reaches the client through every gate on the send
  path (flags, membership, expiry, counters) and survives every job that
  clears that state.
- Error copy keyed by an error code is true at every place the server throws
  that code.

A concurrency fix needs real concurrency in its test, and a remote-call change
one real or sandbox call where one exists, sent by the code itself and checked
for every field it reads. When a runtime error got past type checks, tests,
and the build, add coverage for that class of failure at the boundary that
would have caught it. Before calling a path unverifiable, attempt its cheapest
real run (an isolated temporary project, a local or sandbox host) and report
that attempt's failure.

Substitute only what crosses the process boundary. Take expected values from
the real consumer (the config or routing table the system actually reads), not
from the constant the code under test also reads; a self-consistent test
cannot see drift. Before writing a test that substitutes storage, the network,
or another dependency, needs a build, or asserts on serialized output, read
[test fidelity](references/test-fidelity.md).

## Write and change tests

Before adding a test, find what already covers the behavior at every boundary
and extend that test with an assertion or case. Test every claim the change
makes: a guard described as the real protection gets a case for each bad
shape it rejects, and a new blocking condition is tested in both directions
(blocked, then a retry that succeeds).

Assert only what the design requires, and assert it exactly: exact call
arguments over partial matchers. A guard's test fails when the guard is
deleted. Fix a flaky timing assertion by anchoring it to the values the code
actually used, not by widening the tolerance. Scope a test-only switch to the
narrowest test that needs it.

Change an existing test only when the behavior it encodes changed on purpose,
and state why. When a change turns a test red, fix the code; loosening
assertions, lowering thresholds, or deleting the test hides the regression it
caught.

Before replacing an implementation, a library, a build tool, or a test runner,
pin today's output with a characterization test that passes before and after
the swap; for the checks the old tool ran implicitly, see "Removals and
swaps" in `challenge-every-guard`.

Model-driven behavior (prompts, schemas, model or effort settings) is judged
by an eval rather than unit tests: compare the current setting with each
candidate on realistic, non-production inputs, repeated per arm, and decide
in advance what result would stop the change.

## Keep only tests that earn their place

Every test you add names the production failure it catches and uses only inputs
production can produce; say so in the PR description. Keep a test only if it
survives two imagined edits: it fails when the behavior breaks and passes when
only internals change. So drive the public interface, take expectations from
the requirement, and assert the error type callers branch on, not its message.
Delete tests that are tautological (asserting a mock's output, a fake's
behavior, or a logger's call shape), that test a library's own behavior (its
queue retries or timeouts) rather than your use of it, that cover states
production cannot reach (remove the branch too, including when a coverage gate
flags it), or that duplicate another test, and snapshots or change detectors
with no behavior contract. Keep a test that guards data loss, account takeover,
rollback, a stuck job, or a fixed production bug whenever no other test catches
that failure. Remove any other existing test only when a named check at another
boundary catches the same failure or its contract is obsolete; use the
`prune-codebase` test audit when available.

Before acting on or reporting a speedup, regression, or benchmark figure, read
[benchmarks](references/benchmarks.md).

For retried external effects, durable workflows, or compatibility risks, use
[workflow failure guidance](references/workflow-failures.md). For UI state
changes involving navigation, multi-step flows, async state, permissions,
sessions or accounts, or keyboard and focus, use
[UI state guidance](references/ui-state-verification.md).
