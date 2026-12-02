# Stacks

Read this when the work is a stack of PRs, each based on the one below, or
when it needs code from another open PR.

## Needing another open PR's code

Wait for that PR to merge, coding against its interface meanwhile and saying
so in your body, or stack on it with its author's agreement.

Merging its branch into yours is no shortcut: if you later revert that merge
and your PR lands with a merge commit, their PR then merges without the work
the revert removed
([git's revert-a-faulty-merge](https://github.com/git/git/blob/master/Documentation/howto/revert-a-faulty-merge.adoc)).
Where force pushes are blocked, a branch that already merged one in gets its
own diff rebuilt on a fresh branch from the base, under a replacement PR.

## Working a stack

- Fix a problem in the lowest PR that introduced the code, then carry it up
  the stack the way the repository does (rebase, or merge where force pushes
  are not allowed).
- Each PR is correct at its own head: tests and checks pass with only the PRs
  below it.
- When a contract file (schema, API spec) is copied into several branches or
  repositories, keep the copies identical and compare hashes.
- Generated code goes in its own commit.
- The body of each stacked PR names the PR it is stacked on.
- Merge bottom-up.

## Hotfixes

A fix for unsafe live behaviour is a standalone hotfix on the base branch,
never stacked on unmerged work.
