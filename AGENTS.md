# Working with this guide

Start with [llms.txt](llms.txt) and [agent/deployment.json](agent/deployment.json). The public deployment is the pinned official Analytics MCP using native OAuth with memory. The Firestore adapter is an experimental design supported by historical evidence. The included patch is documentary.

- Local and read-only work: inspect this repository, prepare a separate checkout, validate links/manifests/assets, run the upstream unit suite without live credentials.
- Human approval first: any Cloud mutation, billable build, IAM change, OAuth configuration, public ingress, traffic change, cleanup, release, or submission upstream. Ask once for the scope and again only when a new protected operation is needed.
- Verify the exact lab project, service, region and account. Stop on a mismatch or unexpected policy; do not broaden IAM to resolve an error. Keep production outside the workflow.
- Never request or include secrets, token values, credential files, private URLs, test user identifiers or Analytics rows in chat, logs or reports. Tell the operator where to enter secret material privately.
- Report each checkpoint as passed, failed, blocked or not-run. Use the evidenceReferences for each checkpoint in the manifest to find the verification procedure and current record. Record method and observation before continuing. Maintain separate evidence for local, mocked, historical and live execution.
- Edit one bilingual topic at a time. Use PNGs sourced from HTML/CSS. Run the [review checks](docs/VALIDATION.md) after changes.
