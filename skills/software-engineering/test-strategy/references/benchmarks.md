# Benchmarks

Read this before acting on or reporting a speedup, regression, or benchmark
figure.

## Before the run

- State the decision the number would change. With none, skip the benchmark.
- Measure what the user waits for. A job's duration can include queueing or an
  approval wait, or leave out part of the delivery time.

## Before believing a number

- Name the limiting resource from a run profile. A change that leaves the
  limiter alone cannot explain the gain.
- Rule out errors, skipped or cached work, an untuned side, and an effect too
  small to separate from noise.
- Reproduce over alternating runs of old and new, and report the median and
  range.
- When comparing across dates, replay the same input set: the base moves
  between runs.

If any of these is missing, the result is inconclusive; say so.

## Before adopting a winner

Re-prove it in the real composition. A number from a clean container may not
transfer to the real runner, and a setting that wins a single-job run can time
out once work is split across jobs. A faster variant that adds timeouts or
errors is not faster.
