# OAuth persistence

The problem is process-local authentication state, not absence of OAuth in upstream. A one-instance limit reduces routing inconsistency but cannot guarantee durability during process replacement or scale-to-zero.

Proposed contributions: first a backend-neutral storage interface, memory backend and contract tests; then an optional Firestore backend with security and deployment documentation, subject to maintainer feedback.

A durable record is not a permanently valid Google credential. Expiration, revocation and consent policy still apply. A Firestore transaction does not make an external OAuth exchange atomic.

The full adapted source, configuration variables, migration procedure and public test suite are pending recovery and authorization. Do not use this document as an installer.

[Issue #267](https://github.com/googleanalytics/google-analytics-mcp/issues/267).
