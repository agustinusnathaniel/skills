# Behavior parity

Read this before a behavior-sensitive reduction, or when CLI or integration
flows change.

## Behavior-sensitive reductions

Gather representative real inputs before editing, including cases served by
the mechanism being removed, and compare baseline and replacement on user
outcomes such as search recall and ranking or detection accuracy; documented
examples and mock-only tests do not establish parity.

## CLI and integration flows

Exercise the affected journey through the built or published entry point in an
isolated environment, as `test-strategy`'s "Prove behavior at the real
boundary" describes, checking choices, cancellation, scope, and resulting
state. Report unexercised paths as gaps.
