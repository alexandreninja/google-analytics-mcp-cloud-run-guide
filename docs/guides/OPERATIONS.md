# Operations and costs

Review Cloud Run, Cloud Build, Artifact Registry and Secret Manager usage and billing. Firestore costs apply only when using that backend. Set a budget alert; it is not a hard spending cap.

For a dedicated lab, after confirming no other workloads depend on these resources, delete the lab Cloud Run service, unused lab secrets, lab container images and dedicated runtime identity. Remove the lab OAuth client and consent grants if no longer needed. Inspect billing afterward. Do not delete a shared project or shared database.
