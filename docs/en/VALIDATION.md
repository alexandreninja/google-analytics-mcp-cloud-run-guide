# Validation and evidence

[Português](../VALIDATION.md) · [Audit](../../quality/README.md) · [Walkthrough](getting-started/DEPLOY.md)

## What was verified

| Scope | Observed result |
|---|---|
| Pinned official upstream | Installation under CPython 3.12.14 and 32 upstream tests passed via `python -m unittest discover --buffer -s tests -p '*_test.py'` in a separate checkout without supplied Google credentials. |
| Local HTTP smoke | Official server on loopback with synthetic credentials. Discovery returned 200 and a matching issuer after trailing-slash normalization. The anonymous request returned a Bearer 401 challenge. |
| Source preparation | The preparation script cloned into a fresh directory and verified the pinned SHA. |
| Local official Docker build | Engine 29.8.0, tag `google-analytics-mcp-guide-local:5131882`. Build succeeded, UID 10001, discovery 200 and MCP challenge 401 in a network-disabled container. |
| Documentation patch | `git apply --check` passed against the pinned official revision. |
| Guide scripts | Bash syntax, offline plan and rejection of invalid lab parameters, and syntax of 18 Bash blocks in the guides verified with `bash scripts/test-lab.sh`. |
| Historical retrospective | 85 tests in a memory-configured execution and two real Firestore trials with 6/6 checks each, synthetic records, and two storage objects in one process. The historical audit linked the active image to the 11 reviewed source files. |

The official Dockerfile built on local Linux. The new guide's clean-project deployment, remote client login, and GA4 query remain pending. Discovery and anonymous challenge checks have their own procedure. Those checks do not establish real authorization. The experiment still needs instance/revision continuity, refresh after expiration, user isolation, multiple replicas, Firestore failure, and operational recovery validation.

Local checks and historical evidence support editorial review. The Cloud procedure below is a reference for readers with an authorized environment. [Candidate criteria (Português)](../../quality/RELEASE_READINESS.md)

## Reproduce locally

~~~bash
npm ci
npm test
npm run test:shell
npx --no-install playwright install chromium
npm run render
npm test
~~~

Use Node 24 LTS or compatible and Bash. On Windows, run shell commands from Git Bash or a configured WSL distribution. Dependency installation fetches public packages. Rendering regenerates PNG files from the HTML/CSS sources. Record browser version and observed results; review all 22 PNGs at desktop and mobile reading sizes.

After preparing the source, repeat the local build with Docker:

~~~bash
docker build --tag google-analytics-mcp-guide-local:5131882 "$SOURCE_DIR"
docker run -i --rm --network none --entrypoint python google-analytics-mcp-guide-local:5131882 - < tests/upstream-container-smoke.py
~~~

## Authorized integration test plan

| Case | Required evidence |
|---|---|
| Build, revision, discovery, and challenge | SHA, digest, ready revision, matching discovery issuer, and unauthenticated 401 Bearer challenge. |
| Registration, authorization, and read query | Test client, sequence status, MCP listing and successful minimal query on an approved Analytics test property. Sanitize results. |
| Continuity and renewal | Observed instance/revision switch, same authorization, access-token expiry and refresh grant proven through metadata. |
| Concurrent transitions and revocation | Single consumption, winning storage operation, local rejection after revocation, and behavior on Google errors. |
| Isolation and unavailability | Two users with disjoint property access, test replicas, classified backend failures, zero real data in the report. |

The [candidate matrix](../../quality/TRACEABILITY.md) distinguishes executed checks, simulations, and pending tests.
