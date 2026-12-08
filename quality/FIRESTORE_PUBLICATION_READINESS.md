# Firestore · prontidão para publicação

**Estado:** fonte histórica recuperada e reproduzida em área institucional privada. Publicação aguardando aprovação escrita dos titulares. O guia oficial em memória continua independente.

| Etapa | Resultado deste sprint |
|---|---|
| Base histórica | HEAD `1076b11af612cb3246c93e8cc513215396df3b5e`; árvore de trabalho com os mesmos 11 caminhos auditados na retrospectiva. |
| Preparação | Exportação do Git validada contra a árvore da base. Patch completo com índices Git produzido em cópia independente, incluindo cinco arquivos originalmente não rastreados. |
| Reaplicação | `git apply --check` e `git apply` aprovados na base limpa. Os 11 arquivos reaplicados coincidem byte a byte com o checkout recuperado. |
| Proveniência do build | Leitura em streaming da geração da fonte resolvida no Cloud Build histórico; **11 de 11** hashes SHA-256 coincidiram com a reconstrução. A retrospectiva anterior já ligava o build à revisão ativa pelo digest da imagem. O sprint não revalidou a revisão ativa atual. |
| Unidade | Python 3.12.3, ambiente virtual histórico reutilizado. `unittest discover --buffer -s tests -p '*_test.py'` retornou **85/85** em 1,011 s, com memória selecionada e variáveis de credenciais/projeto Google usuais retiradas do processo. |
| Triagem de conteúdo | Padrões conhecidos de token e host encontrados em um teste foram admitidos somente quando seus bytes já constavam da base pública. A triagem não prova ausência geral de dados sensíveis. |

O patch, a árvore reaplicada, o manifesto de hashes e o log unitário estão disponíveis somente na área de trabalho privada do operador autorizado. A pasta usa permissões 0700 e o patch 0600. Após reiniciar o Cloud Shell, verifiquei novamente o hash do patch, os 11 hashes da árvore reconstruída e a presença do manifesto, do README privado e do log. Nenhuma chave, token, URL privada, conteúdo de teste bruto ou fonte institucional integra esta branch.

## Percurso de reprodução quando aprovado

1. Verificar o destinatário e as permissões listadas na [decisão de licenciamento](LICENSING_DECISION.md).
2. Usar uma cópia limpa da base histórica oficial. Validar o SHA do patch pelo manifesto privado, aplicar com `git apply --check` e depois `git apply`. Conferir os hashes de cada arquivo recuperado.
3. Usar ambiente Python isolado e consultar `pyproject.toml` para as dependências opcionais. Rodar a suíte com memória primeiro e distinguir a biblioteca Firestore simulada do banco real.
4. Somente após aprovar o laboratório e a configuração, executar a opção B do [plano isolado](CLOUD_VALIDATION_PLAN.md). Preservar os limites de concorrência, TTL, expiração externa e rollback.
5. Redigir a contribuição em mudanças pequenas conforme as preferências dos mantenedores. A [Issue #267](https://github.com/googleanalytics/google-analytics-mcp/issues/267) continua uma proposta aberta.

O checklist técnico para distribuição inclui inspeção de licenças/cabeçalhos por arquivo, triagem de segredos independente, decisão sobre exemplos e ressalvas, revisão de audience/resource e testes de duas instâncias, refresh e isolamento real. [Revisão de segurança](SECURITY_REVIEW.md)
