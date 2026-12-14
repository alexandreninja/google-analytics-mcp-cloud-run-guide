# Aceite da candidata documental

A candidata para revisão é um guia técnico independente sobre uma implantação existente, com um percurso público oficial e um estudo experimental de persistência. A criação dos laboratórios A e B do plano anterior foi cancelada pelo mantenedor. Os casos Cloud do plano histórico continuam úteis como referências para leitores em ambientes próprios e autorizados. [Plano histórico](CLOUD_VALIDATION_PLAN.md) · [Evidências Cloud](CLOUD_VALIDATION_REPORT.md)

| Dimensão | Estado da candidata | Decisão ou evidência ainda necessária |
|---|---|---|
| Prontidão editorial | PT/EN, percursos para iniciantes, desenvolvedores, agentes e mantenedores, arquitetura, retrospectiva e 22 PNGs. Candidata submetida ao aceite do mantenedor. | Aceitar texto, escopo e publicação do guia. Um teste real opcional com iniciante vale como evidência editorial após execução e consentimento. |
| Reprodutibilidade local | Fonte oficial fixada, instruções e verificações locais rastreáveis. A adaptação foi reaplicada e testada em ambiente privado. | Repetir em ambiente próprio conforme o [roteiro de validação](../docs/VALIDATION.md). Reprodução pública do adaptador requer artefato autorizado. |
| Implantação histórica | Cloud Run e armazenamento descritos com proveniência, evidência agregada e limites. | Tratar cada observação pelo seu escopo. [Rastreabilidade](UPDATED_TRACEABILITY.md) |
| Redistribuição da adaptação | Código histórico permanece privado. O patch público altera documentação upstream. | Titulares decidem direitos, licença, destinatários e recorte exato. [Licenciamento](LICENSING_DECISION.md) |
| Homologação experimental | Continuidade distribuída, refresh, revogação real, isolamento e falhas ficam como validações pendentes. | São requisitos para alegações de prontidão operacional da arquitetura experimental. [Segurança](SECURITY_REVIEW.md) |
| Publicação | Candidata em `review/v1.0.0`. | Aceite do mantenedor, decisão sobre a licença dos materiais originais e aprovação separada para qualquer merge, release ou envio upstream. |

Os pareceres de 74/100 e 75/100 continuam vinculados aos seus critérios e snapshots originais. Este aceite editorial usa o novo escopo e não atribui nota nem certifica operação em produção. [Auditoria anterior](INDEPENDENT_AUDIT.md) · [Reauditoria](INDEPENDENT_REAUDIT.md) · [Retrospectiva](../docs/ENGINEERING-EXPERIENCE.md)

## Verificações de fechamento

A árvore de implementação foi congelada em `bd982d1a9cbb9d082b7cdfe45eeca71537d7b476`. O validador dessa árvore conferiu 330 referências relativas, 22 PNGs e nove checkpoints. A suíte Bash offline passou. A sintaxe de 18 blocos Bash foi verificada sem executar os comandos documentados. O rerender a partir de HTML/CSS verificou 44 visualizações móveis. A inspeção visual cobriu os 22 PNGs em duas folhas de contato, e o SHA-256 de cada render coincidiu com a imagem versionada.

No upstream fixado em `513188263ec7c0d5290fcbb868bc0523a2753c16`, foram reexecutados 32 testes unitários em Python 3.12.14, a verificação de compatibilidade dos 65 pacotes instalados, a aplicação em modo check do patch documental e os smokes em loopback com descoberta 200, issuer esperado e desafio Bearer 401. O build Docker com rede externa desabilitada e o smoke do container foram preservados como evidência da rodada anterior. O daemon local estava indisponível para reexecução nesta rodada. Os testes privados e Cloud históricos mantêm o escopo da matriz de rastreabilidade. [Validação](../docs/VALIDATION.md) · [Rastreabilidade](UPDATED_TRACEABILITY.md)

A configuração efetiva foi GPT-6.2 Sol · Medium na orquestração, com dois especialistas GPT-6 Luna · XHigh para navegação e escopo das evidências. O auditor independente GPT-6 Luna · XHigh examinou esse snapshot em contexto separado e apontou que a redação do plano e do relatório Cloud ainda sugeria uma rodada futura. Os dois arquivos passaram a tratar os casos como referência em ambiente autorizado. A revisão editorial não gerou nova nota.

## Aceite do mantenedor — 14/12/2026

O mantenedor aprovou o escopo editorial, MIT para os materiais originais sob seus direitos, preservação de Apache-2.0 para derivados, integração da PR #1, tag e release documental v1.0.0 e comentário upstream aprovado após publicação da release. O patch Firestore permanece privado. A autorização não altera evidências históricas, limitações experimentais ou infraestrutura Cloud. Consulte [decisão de licenciamento](LICENSING_DECISION.md). A execução e a confirmação de publicação são registradas separadamente.
