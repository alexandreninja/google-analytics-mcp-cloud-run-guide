# Lacunas iniciais

| Área | Evidência no snapshot original | Resultado esperado da revisão |
|---|---|---|
| Implantação | `DEPLOY.md` usa projeto global, depende de permissões implícitas e tem cuidados insuficientes para a janela do issuer. | Comandos com destino explícito, etapas reversíveis quando possível, pré-requisitos IAM e checkpoints. |
| Acesso | Caminho demonstra ingresso público com OAuth de aplicação. | Explicar aprovação, issuer/callback, conta de teste, escopo GA e desafio anônimo. |
| Proveniência | Um SHA público citado, sem roteiro de comparação ou manifesto. | Distinguir base histórica, revisão pública e fonte da adaptação. Fixar commit e validar. |
| Evidência | Resultados históricos descritos, sem validação reproduzível do guia. | Validador, relatório de cada teste e lacunas declaradas. |
| Aprendizagem | Navegação bilíngue parcial, documentação majoritariamente em inglês, tutor curto. | Trilha completa por checkpoints, glossário, diagnóstico e modos humano/agente. |
| Artes | Dois SVGs no snapshot, três referências inline, texto em inglês. | 11 conceitos em PNG nas duas línguas, fonte HTML/CSS, render determinístico e inspeção. |
| Direitos | Aviso sobre código institucional, sem licença própria ou avisos reunidos. | Preservar copyright upstream e descrever direitos existentes. Escolha de licença dos materiais novos pertence ao mantenedor. |
| Automação | Ausência de harness e checagens de segurança/URLs. | Manifesto, validações locais e CI sem credenciais Cloud. |
