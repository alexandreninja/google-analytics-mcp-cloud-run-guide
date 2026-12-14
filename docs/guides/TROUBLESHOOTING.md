# Diagnóstico por sintomas

[English](../en/guides/TROUBLESHOOTING.md) · [Implantação](../getting-started/DEPLOY.md)

![Diagnóstico do deploy, OAuth, permissões Analytics e estado em memória](../assets/png/diagnose.pt.png)

| Sintoma | Onde olhar | Recuperação e checkpoint |
|---|---|---|
| Build ou deploy negado | Cloud Build, conta de build, Cloud Run, `actAs`, região | Solicite o papel restrito ao laboratório, repita a fase que falhou e verifique revisão Ready. |
| Revisão falha ao iniciar | Logs do sistema filtrados pela revisão, referência e versão do segredo | Verifique IAM do runtime e erro de startup. Retorne à revisão aprovada se já houver tráfego. |
| Descoberta traz issuer incorreto | Configuração da revisão ativa e host do cliente | Fixe issuer HTTPS, confirme tráfego e execute smoke. |
| `redirect_uri_mismatch` | Google Auth Platform → Clientes | Compare o redirect exatamente, inclusive `/oauth/callback`. Repita o login. |
| `invalid_client` | Tipo de cliente Web, ID e referência de versão | Revise metadados em privado e solicite correção autorizada. Preserve os valores dos segredos. |
| 401 anônimo | Cabeçalho de desafio MCP | 401 com Bearer é esperado. Sem cabeçalho, confira IAM e se a requisição chegou ao app. |
| 403 em ferramenta | Escopo concedido, APIs habilitadas, papel da conta de teste na propriedade | Restabeleça acesso de leitura aprovado. Repita somente a consulta de teste. |
| Login pedido após reinício | Revisão, processo e modo de armazenamento | O OAuth oficial usa memória. Nova autorização pode ser necessária. |
| Refresh rejeitado mesmo com storage | Tipo de consentimento, janela de testes, revogação, grant | Investigue validade Google separadamente de perda de registro. |

Use [Segurança](../../SECURITY.md) para reduzir logs antes de pedir ajuda.
