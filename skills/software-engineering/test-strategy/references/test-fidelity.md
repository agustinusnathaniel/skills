# Test Fidelity

Read this when a test substitutes storage, the network, or another dependency,
needs a build, or asserts on serialized output.

- Run storage for real, in memory or in a container, since mocks miss
  key-path, constraint, and partial-update semantics; a faithful in-memory
  implementation (in JavaScript, `fake-indexeddb`) is the next best when the
  real store cannot run.
- Stub the network at the request layer and fail on unhandled requests.
- Fakes behave like the dependency they replace, with its semantics, error
  codes, and API shapes.
- A test that needs a build fails with a build instruction when the artifact
  is missing, rather than silently skipping.
- Assert at the boundary that survives serialization (the response body, the
  serialized message payload, the arguments reaching a client), not the object
  one layer above it.
