# Auditoria independente da candidata

**Parecer: 74/100.** A meta de 95 exige novas evidências e aprovação dos bloqueios. A auditoria foi executada em contexto separado por um especialista GPT-6 Luna com override XHigh, sem participar da implementação.

| Área | Pontos | Fundamentação |
|---|---:|---|
| Engenharia | 13/15 | Manifesto e scripts delimitam escopo, origem versionada e operações protegidas. |
| Reprodutibilidade | 12/20 | Clonagem, instalação, build e smoke local verificados. Faltam Cloud Run em projeto novo e OAuth remoto. |
| Segurança e governança | 12/15 | Deploy privado inicial, segredo versionado, somente leitura e confirmação separada para exposição. Restam controles de segurança para uso ampliado. |
| Testes e evidências | 12/15 | Validações locais e upstream executadas. CI remoto e homologação Cloud ficam pendentes. |
| Onboarding humano | 7/10 | Trilhas PT/EN, simulação e documentação. Falta avaliação com pessoa iniciante. |
| Onboarding de agentes | 8/10 | Manifesto, tutor e percurso novo partindo da URL identificaram checkpoints e aprovações. |
| Documentação | 5/5 | 233 referências locais, 22 PNGs e 9 etapas aprovados pelo validador durante a avaliação. |
| Design e acessibilidade | 4/5 | 22 PNGs inspecionados pelo especialista visual, render repetido e viewport móvel. O auditor abriu quatro amostras. Falta auditoria WCAG e teste com usuários. |
| Open source e licenciamento | 1/5 | Avisos e CLA upstream cobertos. Licença própria e autorização institucional permanecem pendentes. |

## Achados e limites

- **Alto para release aberta.** Resolver os direitos sobre os materiais originais e a adaptação institucional. O candidato contém patch documental, sem fonte institucional. A licença Apache-2.0 das fontes oficiais foi confirmada. A [Issue #267](https://github.com/googleanalytics/google-analytics-mcp/issues/267) estava aberta e sem comentários na consulta.
- **Homologação incompleta.** Docker e loopback sem rede demonstram build e respostas locais. Restam deploy Cloud Run limpo, login de cliente remoto, consulta GA4 autorizada e os cenários experimentais de persistência, renovação e isolamento.
- **Segurança residual.** A auditoria pediu confirmação nominal de exposição pública, marca do serviço criado, separação de identidades e isolamento do contexto de build. Os controles implementados estão em `scripts/deploy-lab.sh`, com guardas negativas reproduzíveis. Audience/resource, abuso de cadastro e redirects merecem revisão antes de uso ampliado.
- **Vínculo de fonte.** A auditoria foi feita em staging, sem metadados Git naquele diretório. O orquestrador registrou o snapshot de implementação e as revalidações no checkout versionado. O snapshot da implementação antes do commit de evidências é `e8a82440936fe25851b1e0f80c8139b439de2b1b`; os limites da revisão independente não foram convertidos em afirmação de equivalência byte a byte de toda a pasta. [Snapshot de implementação](https://github.com/alexandreninja/google-analytics-mcp-cloud-run-guide/commit/e8a82440936fe25851b1e0f80c8139b439de2b1b)

## Verificações

O auditor executou `npm.cmd test`, a suíte Bash offline com Bash explícito e verificações de sintaxe/JSON. O orquestrador registrou 32 unitários do upstream, smoke 200/401 em loopback, build Docker com UID 10001 e smoke descartável com rede externa desabilitada. O histórico do backend experimental, documentado como dois ensaios Firestore 6/6 e 85 testes com memória, foi tratado como evidência histórica. [Validação](../docs/VALIDATION.md) · [Inspeção visual](VISUAL_VALIDATION.md)

A nota avalia a candidata para revisão. Aprovação humana precede qualquer merge, release, publicação de código institucional ou deploy pago.
