# Matriz de rastreabilidade

| Requisito | Entrega | Evidência ou limite |
|---|---|---|
| Etapa Zero e baseline compartilhado | [Inventário](REPOSITORY_INVENTORY.md) e [auditoria](AUDIT_BASELINE.md) | HEAD e 18 arquivos, três commits iniciais, 42 referências relativas e nove destinos HTTP. |
| Engenharia e qualidade | `scripts/`, [contrato](../agent/deployment.json) | Bash, guardas de exposição e separação de identidades aprovados offline. O build recebe apenas exportação do Git fixado. Patch documental checado no commit exato. |
| Reprodutibilidade | [Implantação](../docs/getting-started/DEPLOY.md) e [validação](../docs/VALIDATION.md) | Clonagem oficial e clonagem da branch de revisão executadas. Dependências instaladas e upstream local exercitado. Build e smoke Docker locais aprovados. Deploy Cloud limpo pendente. |
| Governança e segurança | [Controles](../SECURITY.md), [riscos](RISK_REGISTER.md) | Scanner de padrões, aprovação para operações protegidas. Audience/TTL e política do backend requerem validação de produção. |
| Histórico experimental | [Estudo Firestore](../docs/guides/OAUTH-PERSISTENCE.md), [referências](../docs/REFERENCES.md) | 85 históricos e ensaios 6/6. Sem atribuição ao candidato público. |
| Aprendizagem e agentes | [Conceitos](../docs/guides/CONCEPTS.md), [manifesto](../agent/deployment.json), [percursos](EXPERIENCE_REPORT.md) | Paridade editorial, checagem de passos e avaliações marcadas conforme método. |
| Identidade visual | [Validação visual](VISUAL_VALIDATION.md) | Fonte, render, inspeção e dimensões documentadas. |
| Open source | [Direitos](../THIRD_PARTY_NOTICES.md), [patch](../patches/README.md) | Licenças upstream identificadas, issue aberta na consulta, titular deve decidir licença própria e publicação institucional. |
| Independência e release | [Auditoria independente](INDEPENDENT_AUDIT.md), [notas](RELEASE_NOTES.md) | Matriz sem crédito automático para itens pendentes. |
