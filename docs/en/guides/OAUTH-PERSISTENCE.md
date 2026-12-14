# OAuth persistence · experimental study

[Português](../../guides/OAUTH-PERSISTENCE.md) · [Evidence](../VALIDATION.md)

![Process memory compared with the optional Firestore backend](../../assets/png/storage.en.png)

The Ads MCP already offered pluggable storage and encryption in its FastMCP proxy architecture. The Analytics experiment retained the existing native provider and injected async storage with conditional operations. The two stacks have different token contracts. [Ads storage reference](https://github.com/googleads/google-ads-mcp/blob/7452a9d49e3d350403f2610cd7125c60f6d05264/ads_mcp/auth_storage.py)

| Observed contract | Behavior studied |
|---|---|
| `get`, `set`, `delete` | Read, write, and remove OAuth records. Distinguish backend errors from absence and expiration. |
| `consume` | Consume a record once, conditional on eligibility. |
| `replace` | Replace refresh records with transactional validation. The request to Google has its own outcome. |
| Revocation, expiration, and retention | Store markers, enforce logical expiry, and use native TTL only if configured. Google credential validity remains independent. |

Names observed in experimental runtime metadata: `ANALYTICS_MCP_STORAGE_TYPE`, `ANALYTICS_MCP_STORAGE_FIRESTORE_PROJECT`, `ANALYTICS_MCP_STORAGE_FIRESTORE_DATABASE`, `ANALYTICS_MCP_STORAGE_NAMESPACE`, and `ANALYTICS_MCP_STORAGE_ENCRYPTION_KEY`. This guide supplies no installer or values for this backend. Publishing institutional derivative source requires separate authorization.

[Issue #267](https://github.com/googleanalytics/google-analytics-mcp/issues/267) suggests discussing the contract and memory default first, with tests. A separate contribution could add an optional backend if maintainers are interested. Historical evidence covers storage operations; distributed and end-to-end validation is open.

![Contribution path: evidence, discussion, contract, and optional adapter](../../assets/png/upstream.en.png)

The historical adaptation was reapplied to its original base. All 11 reviewed files matched the build source. See the [reproduction report](../../../quality/FIRESTORE_PUBLICATION_READINESS.md) for the private recovery and publication gates.
