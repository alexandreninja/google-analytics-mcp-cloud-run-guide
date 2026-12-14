# Riscos do guia inicial

| ID | Gravidade | Risco | Tratamento proposto |
|---|---|---|---|
| R01 | Alta | Comandos Cloud executados com projeto implícito ou identidade errada. | Exigir projeto de laboratório, parâmetros explícitos e confirmação humana. |
| R02 | Alta | Custo ou exposição pública sem decisão consciente. | Separar planejamento e ação; explicar limites de orçamento, endpoint público, IAM e sinais HTTP. |
| R03 | Alta | Redistribuição não autorizada do patch experimental ou adoção de licença sem titular. | Manter patch institucional pendente e registrar licenças de terceiros. |
| R04 | Alta | Apresentar testes de storage históricos como homologação pública ou de múltiplas instâncias. | Classificar cada evidência por ambiente e definir ensaios pendentes. |
| R05 | Alta | Segredos expostos em histórico, logs, configuração ou exemplos. | Entrada silenciosa, Secret Manager e saída reduzida; verificar padrões no CI. |
| R06 | Média | Deploy inicial com OAuth ativo e issuer ainda indefinido. | Resolver URL de forma controlada e validar descoberta só após configuração final. |
| R07 | Média | Supor que Firestore elimina expiração externa do Google. | Separar durabilidade, TTL, validade de token e limite da janela de testes. |
| R08 | Média | Orientações divergentes em PT/EN e por perfil. | Mesmo percurso de navegação e códigos de checkpoint. |
| R09 | Média | Consumidor interpreta a issue aberta como aceite upstream. | Vincular ao estado observado, evitar afirmações de aceite e revalidar antes da release. |
