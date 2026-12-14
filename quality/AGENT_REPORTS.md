# Relatórios especializados e configuração

O chat orquestrador reportou **GPT-6.2 Sol, Medium**, alternativa aprovada para esta execução. As tarefas especializadas e a auditoria independente foram solicitadas com override **GPT-6 Luna, XHigh**, em contextos separados. O runtime aceitou as respectivas criações. O ambiente limita a três subagentes ativos simultaneamente, portanto as tarefas ocorreram em rodadas. O controle de versões identifica o snapshot e os arquivos efetivamente entregues.

## Etapa Zero · snapshot 8c751fe

| Agente | Escopo e fontes | Evidência, gravidade e recomendação | Verificação e limite |
|---|---|---|---|
| 01 · Arquitetura | README, arquitetura, DEPLOY, VALIDATION, fonte pública fixada e Ads | Médio: explicar fronteira sessão HTTP/OAuth e o modo Bearer externo. Documentar contrato transacional e diferença de FastMCP. | Git e leitura estática concluídos. Sem testes de runtime pelo especialista. |
| 02 · Engenharia | Checkout limpo, patches da retrospectiva, A/D, pyproject e CI upstream | Alto para distribuição: implementação completa ausente. Médio: automatizar checks e isolar baseline. | Dois patches checados nas bases exatas em temporário. Sem reexecução do backend histórico. |
| 03 · Cloud e DevOps | DEPLOY, PREREQUISITES, OPERATIONS, documentação Cloud Run | Médio: papéis IAM do source deploy e setIamPolicy omitidos; rollback insuficiente. Revisão às flags do upstream não encontrou divergência. | Auditoria documental; zero comandos Cloud. |
| 04 · Segurança/OAuth | SECURITY, DEPLOY, retrospectiva e especificação MCP | Alto: fronteira audience/resource e uso de credenciais requer revisão antes de produção; registrar testar rate limit, prazo de refresh e TTL. | Varredura dos 18 arquivos sem padrões de segredo encontrados. Sem simular exploração, acessar tokens ou fazer chamadas Cloud. |
| 05 · QA | TEST_EVIDENCE, VALIDATION, changelog, Git | Alto para release Firestore: 85 históricos e labs 6/6 não cobrem Cloud distribuído. | Links/hashes/whitespace conferidos pelo agente; checagem de aplicação exata feita por engenharia e orquestrador. |
| 06 · Redação | README, índice, guias PT/EN, referência Ads | Alto para UX: aterrissagem bilíngue sem trilhas espelhadas. Reforçar status experimental. | Relato de cinco links ausentes divergiu do snapshot fixado. `git show HEAD:docs/README.md` e os 42 links determinísticos confirmaram zero destinos ausentes. Divergência de tradução confirmada. |
| 07 · Aprendizagem humana | Simulação de iniciante no snapshot e fonte upstream | Médio: pressupõe Bash, projeto e IAM; faltar roteiro de custos, consulta mínima e recuperação. | 42 links completos; revisão simulada, sem usuário humano nem testes Cloud. |
| 08 · Experiência de agentes | Agente novo recebeu URL original e restrição sem mutação | Médio: chegou ao deploy e parou antes de mudar configuração; faltavam manifesto e entrada AGENTS. | Leitura independente, sem Cloud. URLs do README, tutor e pré-requisitos confirmadas. |
| 09 · Design | Snapshot Analytics, guia Ads, fontes HTML/CSS e PNG | Dois SVGs antigos e cobertura restrita. O candidato adota navy e acento laranja e separa oficial/experimental. | Veja [validação visual](VISUAL_VALIDATION.md) para quantidades, execução e limites. |
| 10 · Open source | GitHub, licenças, CLA e direitos institucionais | Licença dos materiais originais e publicação do patch institucional dependem de seus titulares. | Ver [avisos de terceiros](../THIRD_PARTY_NOTICES.md) e [baseline](AUDIT_BASELINE.md). |
| 11 · Auditoria independente | Revisão da versão candidata por sessão separada | Veja [relatório independente](INDEPENDENT_AUDIT.md). | A avaliação não reutiliza contagens históricas como homologação. |

O orquestrador consolidou os achados no [backlog](BACKLOG.md). Arquivos evoluíram por área e as fontes visuais foram preparadas em staging separado para evitar escrita simultânea da mesma entrega.
