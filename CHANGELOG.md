# agustinusnathaniel-skills

## 2.11.0

### Minor Changes

- [#62](https://github.com/agustinusnathaniel/skills/pull/62) [`c9fdbd2`](https://github.com/agustinusnathaniel/skills/commit/c9fdbd25cfb27551dda385349f12cd59a224d03f) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - - `pull-request-readiness`: load before calling a PR ready or mergeable, not only before marking it ready, and give one rule for every reviewer's suggestions.
  - `test-strategy`: the one real or sandbox call for a remote-call change is sent by the code itself and checked for every field it reads.

## 2.10.0

### Minor Changes

- [#59](https://github.com/agustinusnathaniel/skills/pull/59) [`1719fcb`](https://github.com/agustinusnathaniel/skills/commit/1719fcba2fb7c494d90cc8074395c1d2ebd3956a) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - - `pull-request-readiness`: a review suggestion that adds behaviour beyond the PR's goal waits for real occurrences, and an ask to remove or disable what the PR ships goes to the user.
  - `pull-request-review`: judge the PR by the repository's own rule files from the base branch, and raise only problems a changed line causes or exposes.

- [#61](https://github.com/agustinusnathaniel/skills/pull/61) [`3c9ddcf`](https://github.com/agustinusnathaniel/skills/commit/3c9ddcff7cdc1d3de2a74306bb2436ec9a55766e) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - - `pull-request-review`: read the riskiest changed path first, list settings that cannot change after deploy as must-fix, and say what was left unchecked.
  - `pull-request-readiness`: sort every review ask by the PR's goal, so what the goal needs is fixed in the PR and a person's extra behaviour goes to a linked follow-up.
  - `autonomous-improvement-loop`: a recurring watch works out its targets on each run and ends when none remain.

## 2.9.0

### Minor Changes

- [#57](https://github.com/agustinusnathaniel/skills/pull/57) [`cd80b7e`](https://github.com/agustinusnathaniel/skills/commit/cd80b7e340b84b5753a049f2ec0497812ad2d98f) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - - `pull-request-readiness`: list setup outside the code separately, and give a behaviour change with no visual diff a live pass where a preview exists.
  - `challenge-every-guard`: a new mechanism beside an existing one is a finding; flag forwarding functions and repeated adapters; a lock is not a cooldown.
  - `pull-request-review`: never run the PR head with your credentials; cap severity at demonstrated damage.
  - `client-trust-boundary`: prove telemetry scrubbing with synthetic values.
  - `test-strategy`: benchmark guidance, a keep-the-test gate, and measured no-shift checks.
  - `typescript-code-conventions`, `tool-evaluation-and-adoption`: shorter instructions.

## 2.8.0

### Minor Changes

- [#55](https://github.com/agustinusnathaniel/skills/pull/55) [`04a0cfc`](https://github.com/agustinusnathaniel/skills/commit/04a0cfc3b4d09023fbfaad1a3ce5039cc6920b45) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - `pull-request-readiness` reads each reviewer's current state (a "changes requested" review blocks even with every thread resolved; re-request a stale bot review), gives bot suggestions a test (apply when the premise holds, it fixes something real, and it adds no code; otherwise decline with a file:line reason; never defer a valid finding), and falls back to the next best proof with a post-deploy verification plan when the best is blocked; its draft and hotfix rules moved into references. `pull-request-review` requires each assumption about another service to cite that service's code or be marked unverified, and never reports a defect on one alone. CI now caps each `SKILL.md` at 1,000 words.

## 2.7.0

### Minor Changes

- [#53](https://github.com/agustinusnathaniel/skills/pull/53) [`e3c7a3b`](https://github.com/agustinusnathaniel/skills/commit/e3c7a3b9ef973ac3e1c9e06180650a588c45deee) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - `pull-request-readiness` never merges another open PR's branch in for its code (wait, or stack with the author's agreement), and lets a correctness finding stand when `challenge-every-guard` triage settles it with no code, noted as a known limit; `config-drift` edits runtime-stored values from the live production copy and compares code changes against it, and now triggers on feature flags and stored prompts; `challenge-every-guard` triggers when a review or bot finding asks for a guard or test, keeps retry attempts distinguishable from give-up, and records where rollback values are kept; `test-strategy` deletes tests of a library's own behavior; `pull-request-review` judges only its own points and says whether an old PR is still needed. Overflow in the longest skills moved into references.

### Patch Changes

- [#51](https://github.com/agustinusnathaniel/skills/pull/51) [`97af19e`](https://github.com/agustinusnathaniel/skills/commit/97af19e2907b8ec300c3ee22d95f5ef141d886ab) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - `pull-request-review` shapes each paste-ready comment as a question that names the concrete scenario (input, wrong result, who sees it) and its evidence, followed by a proposed fix in one to three sentences, and never re-raises a point the author already settled unless the code it concerns changed.

## 2.6.0

### Minor Changes

- [#49](https://github.com/agustinusnathaniel/skills/pull/49) [`330a852`](https://github.com/agustinusnathaniel/skills/commit/330a8526780e8a5869ac3da77ff6cb6f43f54e78) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - `pull-request-readiness` changes how a waiting PR is held: one that waits on a dependency, a proof, or another PR opens ready with "Merge after: <what>" in its body so review runs meanwhile, and draft is kept for PRs where review would be wasted. A green CI run at the current head now counts for the suites check, so only what CI does not cover runs locally. The stack rules move to a reference file, and the base-branch rule moves to the sync check because it applies outside stacks too. `challenge-every-guard` adds that a flag attribute, log field, header, or config key needs a named reader or is left out.

## 2.5.0

### Minor Changes

- [#47](https://github.com/agustinusnathaniel/skills/pull/47) [`3b28271`](https://github.com/agustinusnathaniel/skills/commit/3b28271d331ae237512ca87634a53f4a24ae0d7d) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - Add six lessons to existing skills. `github-actions-authoring` covers branch globs that skip slashed base branches, the `edited` activity type after a retarget, and the cache limit and worker count for caching speed-ups. The backend change checklist in `challenge-every-guard` fails closed on an uninitialized flag client and orders the irreversible last step of a multi-step operation. `client-trust-boundary` treats bots and model tool sets as clients. `pull-request-readiness` updates a PR branch from its own base and gives new behaviour its own default-off flag.

## 2.4.0

### Minor Changes

- [#42](https://github.com/agustinusnathaniel/skills/pull/42) [`d622f1b`](https://github.com/agustinusnathaniel/skills/commit/d622f1bbd6af5054f4d9981db38954a553f927c3) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - Consolidate the skills so each rule has one home. Rules repeated across skills now live in the skill that owns them, with one-line pointers elsewhere: deploy order and flag safety in `pull-request-readiness` (its merge checklist moves to a reference), implicit checks of a replaced tool in `challenge-every-guard`, thread replies in `pull-request-review`, tenant identity in `client-trust-boundary`, CI read-back in `github-actions-authoring`, and test bars in `test-strategy`. `architecture-decision-framework` is retired: most of it restated decision practice a current model follows unprompted. A few rules a current model already follows are dropped from `prune-codebase`, `pull-request-review`, and the autonomous loop's PR template. Descriptions lose synonyms. `admin-panel-engineering` again states the scope of every export, including fixed reports. AGENTS.md gains a "Keeping skills small" section.

- [#40](https://github.com/agustinusnathaniel/skills/pull/40) [`8993889`](https://github.com/agustinusnathaniel/skills/commit/8993889bffe2a632fc34ec429d8481cec7ed1b35) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - Consolidate verification and review lessons into existing skills without growing them. `test-strategy` gains a "prove behavior at the real boundary" section (parameters reaching the server, wrappers that return failure results, config applied to existing resources, event delivery through every gate, error copy at every throw site, checks an old build tool ran implicitly) and regroups its test rules; its UI reference covers walking multi-step flows backwards and behavior-only UI assertions. `challenge-every-guard` covers data variants and unneeded hunks; its backend checklist adds empty-filter bail-outs and latest-state event consumers. `pull-request-readiness` covers shared-workflow callers, body rendering, reviewer requests holding at each head, base-scoped lint, and merge blockers. `pull-request-review` edits an earlier thread reply instead of posting again, and the admin domain reference keeps operator hints from pointing at someone else's account.

- [#43](https://github.com/agustinusnathaniel/skills/pull/43) [`3eb97d8`](https://github.com/agustinusnathaniel/skills/commit/3eb97d8f040be8e6a3a910153dc9655e86de7f28) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - Add three lessons to existing skills. The backend change checklist in `challenge-every-guard` notes that LLM SDK errors can carry raw model output through their message and cause chain into error trackers, so scrub at the reporter. `client-trust-boundary` says security and infrastructure docs never describe a working bypass. `pull-request-review` re-checks the head commit and the user's own reviews right before posting an approved review.

### Patch Changes

- [#44](https://github.com/agustinusnathaniel/skills/pull/44) [`48937ae`](https://github.com/agustinusnathaniel/skills/commit/48937ae2947128573bee275e7d335e10706162b1) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - Mark the repository's authoring guide (`AGENTS.md`) as a manual rule, so Devin no longer loads it as an always-on rule in every session that uses these skills.

## 2.3.0

### Minor Changes

- [#38](https://github.com/agustinusnathaniel/skills/pull/38) [`8a11c17`](https://github.com/agustinusnathaniel/skills/commit/8a11c17f20559effb050fa9d811c8079caa1e0f2) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - Add `typescript-code-conventions` (signatures, control flow, errors, types, modules, and React components, with a self-check for repositories without a linter) and `react-app-structure` (where pages, routes, page logic, and API calls go in a React web app). Both follow the repository's own rules and sibling files first.

## 2.2.0

### Minor Changes

- [#35](https://github.com/agustinusnathaniel/skills/pull/35) [`833df7b`](https://github.com/agustinusnathaniel/skills/commit/833df7b91bef56560f38c74e4de209e88e95e60f) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - Retire and rename skills so each covers a recurring task in a stack the repo maintains:
  
  - **webhook-integration**, **domain-research**, **release-notes**, and **delegating-to-coding-agents** are retired. Uninstall them, or keep an installed copy if you still rely on it.
  - **mobile-app-shell** is renamed **expo-app-foundations** and scoped to Expo and React Native app foundations: a remotely controllable minimum supported version before the first release, other remote values only over a secured channel, over-the-air updates matched to binaries by runtime version and environment, proactive refresh where clocks are trustworthy plus one shared refresh on 401, and screen-capture blocking per screen. Reinstall and select the new name.
  - **autonomous-improvement-loop** names GitHub and `gh` as its target, follows the repository's branch-update policy, and uses neutral branch, label, and base-ref names.

- [#33](https://github.com/agustinusnathaniel/skills/pull/33) [`d345c2a`](https://github.com/agustinusnathaniel/skills/commit/d345c2aae2a852258c5dff270f351c5538d06156) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - Fold recurring review lessons into the skills that own them, and generalize skills for public use: stack-specific advice is labelled (React, JavaScript, node-postgres, MongoDB, GitHub, Expo/EAS, Astro, TanStack Query) and personal preferences are scaled to stakes.
  
  - **challenge-every-guard**: security and trust-boundary checks stay whatever their tier, and practically-never cases are handled like impossible ones unless they would leave real users with wrong data, locked out, or visibly broken. Enumerate every caller, reader, and writer before claiming coverage; find why a guard or test exists before cutting it; optimizations lose no signal; no placeholders for later phases; let the owning service validate its own invariants; risks a person decides go in the written steps someone follows. The backend checklist adds acknowledging only final outcomes, reading retry and dead-letter policy, bounding work per delivery, failing closed on missing safety inputs, logging and counting every silent path, and an atomic per-element update.
  - **test-strategy**: keep a bug's reproduction as a regression test unless an existing test pins it; label a defensive fix for an unreproduced bug as unverified; prefer E2E that ends in a reproducible artifact; assert at the serialized boundary, extend existing tests, test claims in both directions, pin output before swapping an implementation; judge model-driven behavior with an eval.
  - **pull-request-readiness**: re-read the merge box after every push, answer every review thread (bots included), fix correctness findings by default, map many reviewer points to commits, hold a PR by drafting it and removing reviewers, follow the repository's release tooling for versions, and give the production safety answer.
  - **pull-request-review**: follow the user's preferred depth, lead with must-fix findings and mark minor points non-blocking, check fixture provenance, follow the project's AI-disclosure policy, and answer the reviewer's actual question.
  - **github-actions-authoring**: an aggregator job for required checks, timeout headroom from recent runs, full-SHA action pins, the concurrency re-run trap, bot PRs for protected branches, the `GITHUB_TOKEN` trigger limit, and speed-ups that lose no signal.
  - **admin-panel-engineering**: Cancel focus on destructive confirmations, destructive styling per the design system, closable dialogs while jobs run, operator status copy with a reason code and next step, exact permission identifiers, grant rules without a single role ladder, self-approval only where policy allows, irreversible capabilities in approvals and notifications, and fixing every instance of copied code.
  - **tool-evaluation-and-adoption**: version claims checked against the registry; prefer aligning a package family on one release and pin back only with a recorded reason; static source inspection allowed in evaluate-only; a jurisdiction and licensing check; dependency and supply-chain alert triage.
  - **prune-codebase**: list remaining reductions at the first PR and continue within the user's scope or budget; split into independently reviewable PRs.
  - **codebase-dossier**: the outline is an example to adapt, not a required format.
  - **config-drift**: the client version skew reference covers detecting and refreshing stale clients in general, with service workers (vite-plugin-pwa and Workbox, including its reload behavior) labelled as one stack.
  - **client-trust-boundary**, **hydration-safe-state**, **url-state**, **bulk-import-engineering**, **calculation-correctness**, and **architecture-decision-framework**: generalized wording and stack labels.

## 2.1.0

### Minor Changes

- [#31](https://github.com/agustinusnathaniel/skills/pull/31) [`959397b`](https://github.com/agustinusnathaniel/skills/commit/959397b134606269ac2235546b249e339cb4b192) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - Add four skills distilled from recurring review and delegation lessons:
  
  - **challenge-every-guard**: triage each guard as impossible, rare, real, or unknown with evidence, match sibling code, write once from one computation, and check backend changes against a checklist of recurring failure classes, each tiered by evidence.
  - **pull-request-readiness**: shape the PR list before code, keep stacks correct at every head, check readiness against CI, bots, and reviewers, and give the full pre-merge and post-merge checklist before anyone merges.
  - **pull-request-review**: review others' PRs for critical findings only, in the user's own voice, and post review comments only after the user approves the exact text.
  - **delegating-to-coding-agents**: one owner session per PR, literal-proof briefs, watching on a timer instead of through another agent, and DONE / PARTIAL / NOT DONE / WRONG verdicts against the pushed head.
  
  **test-strategy** now reproduces a bug with the cheapest failing check before patching it, keeps that reproduction as a regression test only when it guards a production failure no other test covers, and requires every kept test to name the production failure it catches using production-reachable inputs.

## 2.0.0

### Major Changes

- [#29](https://github.com/agustinusnathaniel/skills/pull/29) [`134daf0`](https://github.com/agustinusnathaniel/skills/commit/134daf032b2a1e1ce306c27d9f81e9b48e0b93f4) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - Remove the **framework-migration** skill. In testing, agents did not load it for routine migrations such as replacing axios with ky, even when its description named that exact case, and results matched runs without it.
  
  Its most useful rule moves into **tool-evaluation-and-adoption**: when an adoption replaces a tool, match the old tool's implicit defaults (retries, timeouts, serialization) and remove the old tool everywhere in the same change, including dependencies, scripts, hooks, CI, editor settings, and docs.
  
  If you invoked `framework-migration` by name, use `tool-evaluation-and-adoption` instead.

## 1.2.0

### Minor Changes

- [#27](https://github.com/agustinusnathaniel/skills/pull/27) [`cd2a164`](https://github.com/agustinusnathaniel/skills/commit/cd2a164a44943bb191162950281df7cd8ee9ea68) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - Update five existing skills:
  
  - **bulk-import-engineering** now also covers backup and restore and JSON, CSV, or spreadsheet import and export in offline-first apps, so it loads for those tasks too. Imports validate the whole file before writing, can roll back a failed restore, and merge rows field by field instead of skipping existing ids.
  - **test-strategy** prefers real storage over mocks, fails tests on unhandled network requests, and takes expected values from the real consumer. When a change breaks a test, the agent fixes the code or states why the test's contract changed, instead of weakening the test.
  - **prune-codebase** also removes what a starter template or fork brought in but the product never used, such as demo keys, sample auth, and upstream URLs.
  - **autonomous-improvement-loop** keeps per-target rules learned from merged and closed deliveries, treats a cycle that changes nothing as valid, and pins the model for each scheduled job.
  - **tool-evaluation-and-adoption** records why a tool was switched and what would reverse that decision, and covers evaluating a platform that client work will be built on.
  
  If you installed these skills individually into a user-level skills folder, reinstall them. Some hosts load a user-level copy in place of the plugin's newer one.

- [#27](https://github.com/agustinusnathaniel/skills/pull/27) [`cd2a164`](https://github.com/agustinusnathaniel/skills/commit/cd2a164a44943bb191162950281df7cd8ee9ea68) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - Add twelve software-engineering skills. Each is listed with the tasks it applies to:
  
  - **admin-panel-engineering**: building admin panels, backoffice apps, and internal tools, covering permission-gated pages and menus, login and logout, tenant scoping, list pages, exports, and audit trails. Includes Ant Design, Filament, and SWR references.
  - **client-trust-boundary**: exposing environment variables or API keys to a web or mobile client, calling Firebase, Supabase, or Convex from the client, or gating features by role in the UI.
  - **calculation-correctness**: code that computes money, dates, units, counters, or derived metrics.
  - **config-drift**: changing environment variables, build or header config, service workers, hosting config, or CI, and when a setting seems to have no effect.
  - **framework-migration**: replacing a library, linter, framework, or host, or upgrading across a major version. Includes HTTP client, lint and format, and hosting references.
  - **github-actions-authoring**: writing or debugging GitHub Actions workflows and reusable workflows.
  - **hydration-safe-state**: hydration mismatches, theme flashes, and browser state (localStorage, sessions, viewer time) in prerendered or server-rendered apps.
  - **mobile-app-shell**: React Native and Expo app shells covering environments and release channels, remote config and forced updates, token refresh, push notifications and deep links, and web views.
  - **release-notes**: changelogs and release notes for end users, developers, or maintainers. It asks which reader to write for when the target doesn't say.
  - **url-state**: filters, pagination, and share links stored in the URL.
  - **webhook-integration**: payment and other provider webhooks, settlement and reconciliation, partner APIs, queues, and scheduled sync jobs.
  - **codebase-dossier**: writing an evidence-cited dossier of a codebase. It runs only when you invoke it by name, on every host that supports manual-only skills.

## 1.1.0

### Minor Changes

- [#21](https://github.com/agustinusnathaniel/skills/pull/21) [`c07c96c`](https://github.com/agustinusnathaniel/skills/commit/c07c96c94060aa2571235675dec21813250eaeca) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - Fold recurring session feedback into prune-codebase, test-strategy, architecture-decision-framework, and tool-evaluation-and-adoption: an open PR is a checkpoint rather than completion, agent-instruction reductions are audited by obligation, verification runs on the surface users run, feedback naming one item triggers a whole-artifact audit, and tool evaluation now covers upgrade and switch questions.

### Patch Changes

- [#26](https://github.com/agustinusnathaniel/skills/pull/26) [`19ca935`](https://github.com/agustinusnathaniel/skills/commit/19ca9359c84db2e5422006f723f758c984197ef9) Thanks [@agustinusnathaniel](https://github.com/agustinusnathaniel)! - Add a ZCode-native manifest (`.zcode-plugin/plugin.json`) so ZCode no longer relies on the `.claude-plugin/plugin.json` fallback.
