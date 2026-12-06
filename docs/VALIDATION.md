# Validation and evidence

The engineering retrospective dated 2026-12-06 reported 85 passing tests and two historical experiments against real Firestore, six checks each. Synthetic records persisted across two storage objects in the same Python process; only one concurrent replacement of a refresh-token record succeeded. The audited Firestore revision received 100% of traffic at the time.

Not established: continuity after actual Cloud Run instance replacement, refresh after access-token expiration, isolation of concurrent real users. The public guide's commands have not been executed end to end in a clean project.

Before claiming production readiness, test these scenarios in an isolated environment, record the source revision, configuration (redacted), timestamps and expected/observed behavior. Do not confuse unit tests with deployment validation.
