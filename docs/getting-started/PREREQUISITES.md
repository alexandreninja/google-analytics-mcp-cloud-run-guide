# Pré-requisitos / Prerequisites

Use a dedicated Google Cloud lab project with billing enabled and authorized access to Analytics properties. You need permission to enable APIs, deploy Cloud Run, build containers, configure OAuth consent and web clients, and grant runtime identities access to Secret Manager. Follow organizational IAM policies; do not grant broad owner roles simply to bypass errors.

Enable Cloud Run, Cloud Build, Artifact Registry, Secret Manager, Analytics Data and Analytics Admin APIs. Firestore is not required for the official memory-backed route.

Use Cloud Shell or a workstation with Git and gcloud. Review [official instructions](https://github.com/googleanalytics/google-analytics-mcp/tree/513188263ec7c0d5290fcbb868bc0523a2753c16) before proceeding. Cloud resources may incur charges.

Continue to [deployment](DEPLOY.md).
