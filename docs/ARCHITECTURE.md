# Architecture

![OAuth persistence comparison](assets/oauth-persistence.svg)

The official native OAuth provider stores dynamic clients, pending authorizations, authorization codes, access tokens and refresh tokens in process memory. Stateless HTTP does not make that state durable.

The experimental adaptation retains the native provider, adds an asynchronous storage contract and keeps memory as the default. Firestore is an optional backend with authenticated encryption, logical expiration, single-use code consumption, transactional record replacement and persistent revocation markers.

This diagram describes the design, not a guarantee of multi-instance production continuity. See [validation](VALIDATION.md) and [upstream proposal](https://github.com/googleanalytics/google-analytics-mcp/issues/267).
