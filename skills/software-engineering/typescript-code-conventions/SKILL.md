---
name: typescript-code-conventions
description: >
  Write TypeScript that fits the repository first and these conventions
  second, with or without a linter. Use when writing or changing TypeScript
  or TSX, or when a lint rule on function shape, errors, types, imports,
  exports, file names, or React components fails.
---

# TypeScript Code Conventions

These are defaults; the repository decides first. Code written to them
passes the linters that enforce them and reads like its neighbours.

## Order of authority

1. **Framework contract.** A signature, file name, export, or class shape the
   framework or a library dictates (below).
2. **The repository's own rules.** Its agent instructions (`AGENTS.md`,
   `CLAUDE.md`, `CONTRIBUTING.md`), and its lint, format, and `tsconfig`
   settings.
3. **The siblings.** Existing files of the same kind next to the change.
4. **These conventions**, for whatever the first three leave open.

Before writing, read the repository's agent instructions and lint config. For
each file you touch, match the majority shape of its siblings, as the
`challenge-every-guard` skill's "Copy the sibling first" describes. Where the
repository differs from a convention here, follow the repository and name the
difference once in your summary. Existing code keeps its current shape unless
the user asks for it to change.

## Framework contracts

The convention applies to your code around a contract, never to the contract
itself:

- **Callbacks with a positional contract** keep it: `reduce`, `sort`,
  middleware `(req, res, next)`, and hooks or transactions a library calls
  positionally.
- **Express error handlers** keep all four parameters
  `(err, req, res, next)`, even when `next` is unused. Express recognises an
  error handler by `fn.length === 4`; with fewer parameters it runs as plain
  middleware and errors skip it.
- **NestJS** classes keep constructor injection (one parameter per injected
  provider), parameter properties, enums, static-only classes, and empty
  constructors the framework needs.
- **Framework-loaded files** default-export: Next.js `page`, `layout`,
  `template`, `loading`, `error`, and `not-found` files, Expo Router screens,
  and tool config files such as `vite.config.ts`. Next.js `route.ts`
  handlers stay named (`GET`, `POST`).
- **Route folders** keep the router's file names: `$id.tsx`, `[id].tsx`,
  `(group)`, `_layout.tsx`, `+not-found.tsx`.

## Conventions

The conventions, with their reasons, fixes, and lint rule names, live in these
references; read each one that covers what you are changing:
[functions and control flow](references/functions-and-control-flow.md),
[errors and async](references/errors-and-async.md),
[types and modules](references/types-and-modules.md), and
[React and Expo components](references/react.md).

## When a linter flags one of these rules

Change the code to meet the rule. Raising a limit or adding a suppression is
for a framework contract only, and the suppression comment names the
contract, for example `biome-ignore lint/complexity/useMaxParams: the
transaction API is positional`. Each reference lists the usual fix per rule.

## Check

Done when every file in the diff meets the references that cover it and the
sibling and suppression rules above, except where the repository's rules or
siblings decided otherwise. Without a linter, check the diff against them
yourself; the ones easiest to miss are an options object past two parameters,
named exports, kebab-case file names, `Array<T>`, `cause` on rethrow, and the
60-line function and 500-line file limits.
