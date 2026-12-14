# Arquitetura e limites

[English](en/ARCHITECTURE.md) · [Implantação](getting-started/DEPLOY.md) · [Evidências](VALIDATION.md)

![Cliente remoto, Cloud Run, OAuth Google e APIs Analytics](assets/png/architecture.pt.png)

| Caminho | Transporte e credencial | Estado |
|---|---|---|
| Oficial local | STDIO e credencial do ambiente | Um processo para o cliente local. |
| Oficial remoto com OAuth nativo | Streamable HTTP. O cliente usa descoberta, registro, consentimento Google e callback. | O transporte stateless dispensa sessão MCP em memória. O provedor ainda guarda clientes, estados de autorização, códigos e tokens no processo. |
| Oficial remoto com Bearer externo | O agente obtém e envia a credencial por requisição. | A sessão/delegação fica a cargo do agente compatível. Este caminho não usa o armazenamento do provedor OAuth nativo. |
| Experimento institucional | Preserva o provedor Analytics e injeta um armazenamento assíncrono opcional. | Firestore para registros cifrados, memória padrão. Implementação indisponível neste guia. |

![Descoberta, autorização, callback, troca e uso de token](assets/png/oauth.pt.png)

No caminho deste guia, Cloud Build e Artifact Registry constroem e armazenam a imagem. Cloud Run a executa. Secret Manager injeta uma versão do segredo para a identidade de execução. OAuth e Analytics avaliam a identidade do usuário. Uma revisão nova ou substituição de processo pode perder estado em memória, mesmo com limite de uma instância.

![Processos podem ser substituídos após atualização ou escala a zero](assets/png/lifecycle.pt.png)

![Secret Manager e identidades do Cloud Run; Firestore como opção experimental](assets/png/secrets.pt.png)

O cliente confirma o issuer HTTPS e usa `/mcp`. Chamadas das ferramentas exigem a credencial e permissões da propriedade de teste. O caminho remoto está limitado ao laboratório e à avaliação dos controles descritos em [Segurança](../SECURITY.md). [Servidor oficial fixado](https://github.com/googleanalytics/google-analytics-mcp/tree/513188263ec7c0d5290fcbb868bc0523a2753c16)
