# Troubleshooting

| Symptom | Check |
| --- | --- |
| Authorization fails | Exact callback URI, OAuth Web client, consent/test user configuration, issuer URL |
| Cloud Run fails to start | Revision logs, runtime identity, secret access, container port |
| Tools return permission errors | Analytics property access, granted scopes, enabled APIs |
| Reauthorization after restart | Native OAuth state is in process memory |
| Refresh token rejected despite persistence | Google credential validity, consent policy and revocation |

Never paste secrets, tokens or raw private logs into an issue. The experimental backend is not yet distributed here.
