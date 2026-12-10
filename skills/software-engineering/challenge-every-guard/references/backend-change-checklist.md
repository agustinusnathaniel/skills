# Backend Change Checklist

Failure classes that recur in backend review. Each failure class is a
candidate, not a mandate: for every section the diff touches, record where the change handles
a **real** one or why an item does not apply.

Related skills own neighbouring checks: `client-trust-boundary` for
caller-supplied ids and authorization, `config-drift` for whether a deploy
or config change took effect, and `pull-request-readiness` ("Check readiness" and its merge checklist)
for deploy order and feature flags.

## Coverage claims

Before claiming a guard or fix covers a flow, list every caller performing the
same side effect (open PRs included), every reader and writer of a changed key
across services, sibling endpoints that need the same check, and every variant
of the data it touches: kinds of the same record, aliases and primaries, mixed
case, empty values. Say how existing and new records end up right, and name in
the PR the paths it does not cover.

## Writes to shared records

- One computation, one write: decide in memory with pure functions, then write
  once or in idempotent batches, replacing loops of awaited writes with
  re-check passes.
- Re-read the record from its source of truth before acting on it; a copy held
  elsewhere may be stale.
- Treat a missing, failed, or empty input to a filter or safety check as
  unknown and fail closed. An empty field in a bulk update or delete filter
  matches every row: bail out before the write. A feature-flag or config
  client returns its default until it has initialized, so wait for
  initialization or deny. A record that does not exist is an answer (no
  policy applies), not a failed lookup.
- Put each checked precondition in the write's own condition, such as a
  conditional update or a `WHERE` clause. A separate read, then write, lets
  the state change between the two.
- A lock gives exclusion, not a cooldown: "once per window after success"
  needs its own dedupe record. Key the lock on the entity that owns the state
  being changed, such as the balance holder, not whoever triggered the write.
- Write only the fields that changed, or fence the write with a version;
  writing back a whole record or array read earlier overwrites concurrent
  edits. Change one array element with an atomic update matched on its old
  value (With MongoDB: a positional update or `arrayFilters`), so a replay or
  a concurrent change matches nothing.
- Before matching records across systems, confirm which identifier each one
  stores; two systems can key the same entity differently.
- Make a new API's inputs required at the boundary unless a default is
  deliberate and documented. It has no legacy callers, and optional inputs
  grow defaults nobody chose.

## Calls to other systems

- Give every outbound call made from a job or consumer a timeout, so a hung
  dependency cannot stall the worker.
- A preflight check uses the same lookup and key as the operation it predicts;
  otherwise it approves cases the real path rejects.

## Events and messages

- Make the state change and its event atomic, for example with an outbox
  table written in the same transaction. Publishing separately can lose the
  event, or report failure after the change has committed.
- Give each event type one owner and one typed payload definition, so
  producers cannot drift apart. Confirm from the producer which event carries
  a case before coding a branch for it.
- Make consumers idempotent and act on the latest state read from the owner,
  not the event's payload: deliveries repeat and arrive out of order, and a
  late event processed after its own rollback must not undo it.
- Acknowledge only final outcomes; make transient, lock, and stale-read
  failures retryable, since an ack drops the message.
- Before relying on redelivery, read the subscription's retry and dead-letter
  policy and the consumer library's error handling.
- Bound the work per delivery to what one lease or ack deadline covers.
- Before emitting an existing event in bulk or with a new meaning, check
  every subscriber, since each one reacts.

## Data and queries

- Ship each new query shape with the index it needs, and check its plan
  against production-sized data. A missing index passes tests and fails under
  load.
- Normalize values at write time with a one-time backfill, rather than in
  every query; query-time normalization usually defeats the index.
- Data scripts dry-run by default and write only with an explicit flag, so a
  mistaken run changes nothing.
- Size per-record work against the largest real records, not fixtures.

## Long-running work

- Save progress in the same write as the work it records, so a restart
  resumes instead of repeating or skipping.
- Bound concurrency and request rate to what the called dependencies allow.
- Log and retry a failure in derived or secondary data rather than failing
  the whole run.
- In a multi-step operation, run the irreversible last step (close,
  deactivate, or delete the source) only when every earlier step succeeded.
  A step that failed or could not run marks the result incomplete, and the
  summary people read says so.

## Audit and alerts

- Every path that changes data, including replays and repair scripts, writes
  the same audit entry; a path that skips it leaves changes nobody can trace.
- Name who acts on an alert before adding it. Alerts nobody owns teach people
  to ignore alerts.
- Give every state real users or data can get stuck in a way to detect it
  and a documented way out.
- Keep personal data, user content, and secrets out of logs. LLM SDK errors
  can embed raw model output in their message and cause chain, so scrub them
  at the error reporter, not only at your log calls.
- Give every deliberately silent path (swallowed error, skip, give-up) a log
  line and a durable counter that a status or alert reads.
- When a retry change alters an existing failure log or alert, its reader can
  still tell a failed attempt from the final give-up.

## Rollback

Rollback restores exactly what the forward change replaced, names where those
replaced values are kept, and states what happens to records created after it
ran. A rollback that restores too much loses newer data.
