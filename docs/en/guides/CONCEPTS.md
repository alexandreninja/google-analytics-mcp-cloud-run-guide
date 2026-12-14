# First concepts and terminal practice

[Português](../../guides/CONCEPTS.md) · [Prerequisites](../getting-started/PREREQUISITES.md)

| Term | What it means here |
|---|---|
| Terminal, Bash, and Cloud Shell | A terminal accepts text commands. Bash is the shell used by the examples. Cloud Shell provides Bash in the browser. |
| Directory and variable | `pwd` shows the current folder, `ls` lists files, and `cd FOLDER` opens a folder. `"$PROJECT_ID"` reads a variable, with quotes preserving the complete value. |
| Git and commit | Git tracks versions. `git clone URL` creates a copy. `git rev-parse HEAD` prints the exact version identifier. |
| MCP, STDIO, and Streamable HTTP | MCP standardizes tool discovery and use. STDIO connects a client to a local process. Streamable HTTP uses a remote endpoint such as `/mcp`. |
| OAuth and issuer | OAuth lets people grant scoped access. The issuer identifies the authorization server. |
| Callback and token | The callback receives Google's response. An access token allows time-limited calls. A valid refresh token can get a new access token. |
| Cloud Run and revision | Cloud Run executes containers. A revision records an immutable template version. A revision can start new processes. |
| Secret Manager | Stores secrets and versions. The runtime identity should read only what it needs. |
| Firestore | A managed database studied for durable OAuth state. The official deployment in this guide uses memory. |
| IAM and GA4 property | IAM governs Cloud resources. Analytics property access uses separate permissions. |

**Practice without provisioning.** Open Cloud Shell and run `pwd` and `git --version`. Expect a path and a version. Read a command's prompt before typing. Replace literal placeholders and avoid sharing token values or real data. Each [deployment step](../getting-started/DEPLOY.md) shows what to expect and when to stop.
