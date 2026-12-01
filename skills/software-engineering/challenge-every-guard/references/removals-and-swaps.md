# Removals and swaps

Read this before refactoring, removing a guard or test, replacing a tool,
library, or build step, or making a speed or cost change.

## Preserve prior behaviour when refactoring

Before removing a guard or test, find why it was added (the commit and the
regression it guards), which boundary or equivalent protection still enforces
its invariant (check it against the relevant invalid inputs), and whether
removing it starts a retry or redelivery loop. List destructive deletions for
approval first. Which tests to keep is `test-strategy`'s call.

## Swaps and optimizations lose no signal

In a speed or cost change, or when replacing a tool, library, or build step,
every dropped check is shown redundant or replaced, including what the old one
did implicitly (type checking during a build, environment validation, retries,
timeouts, serialization defaults). Name side costs up front.
