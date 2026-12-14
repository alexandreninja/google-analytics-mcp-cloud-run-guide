# Operations, costs, and cleanup

[Português](../../guides/OPERATIONS.md) · [Deployment](../getting-started/DEPLOY.md)

**Operate.** In the Console, open Cloud Run → service → Revisions. Record the ready revision, traffic split, and image digest before changing anything. Inspect request and system logs scoped to the revision. Export only counts or status. Review costs for Cloud Build, Artifact Registry, Cloud Run, and Secret Manager. Firestore applies to the experiment. Budget alerts and per-revision instance limits are not spending caps. [Budgets](https://docs.cloud.google.com/billing/docs/how-to/budgets) · [Instance limits](https://docs.cloud.google.com/run/docs/configuring/max-instances)

**Traffic rollback.** Use the lab variables. Set `PREVIOUS_REVISION` to the exact name of a known revision. The first two commands are read-only. Traffic updates require human approval.

~~~bash
gcloud run revisions list --service="$SERVICE" --project="$PROJECT_ID" --region="$REGION"
gcloud run services describe "$SERVICE" --project="$PROJECT_ID" --region="$REGION" \
  --format='table(status.traffic[].revisionName,status.traffic[].percent)'
# After separate approval, use the exact prior revision:
gcloud run services update-traffic "$SERVICE" --project="$PROJECT_ID" --region="$REGION" \
  --to-revisions="$PREVIOUS_REVISION=100"
~~~

**Checkpoint.** Check the traffic split, run the smoke check, and validate with the test client. Rollback changes which revision serves traffic. OAuth configuration, external data, and secrets have their own lifecycles. For first deploy with no earlier revision, remove public access and inspect the failure before retrying. [Official rollback procedure](https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration)

**Cleanup.** After approval and a dependency check, remove only the service, images, secret, runtime identity, and OAuth client created for this lab. Use the corresponding Console pages and verify the IDs before confirming deletion. Leave shared projects, APIs, identities, and databases under their owners' control. Review billing and inventory afterward.
