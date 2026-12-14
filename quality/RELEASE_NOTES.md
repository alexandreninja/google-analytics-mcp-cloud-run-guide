# Notas do candidato v1.0.0

Estas notas registram a primeira avaliação da candidata em `review/v1.0.0`. Consulte os [critérios editoriais atuais](RELEASE_READINESS.md) para a decisão de publicação do guia.

## Entregas
- Trilha de laboratório PT/EN para a fonte oficial fixada, com passos de IAM, OAuth, recuperação e custos.
- Scripts de preparo e implantação em fases, smoke HTTP e testes locais.
- Entrada para agentes, manifesto de checkpoints e contrato de evidências.
- Artes HTML/CSS e PNGs bilíngues, patch documental, referências e auditoria.

## Evidência do container local

A imagem oficial foi construída localmente com Docker Engine 29.8.0 e identificada por sha256:45d119cc5a2b83eb4ba9191b23b64183bca8507330ca575eeaa9360ff9b26dd9. O smoke descartável exercitou UID 10001, descoberta e desafio MCP 401 com rede externa desabilitada. Esse ID corresponde somente à construção local observada.

## Revisão pendente

A avaliação independente foi 74/100 frente à meta de 95. A nota conserva os pontos dos requisitos comprovados e registra os demais como pendentes.
- Autorizar e executar homologação em projeto novo antes de afirmar reprodução Cloud ponta a ponta.
- Resolver direitos dos materiais originais do guia e decidir se o patch experimental pode ser proposto em público. O guia atual inclui apenas patch documental.
- Verificar configuração de audience/resource de acordo com a versão do SDK, políticas de abuso, escopos e retenção antes de ampliar uso.
- Demonstrar persistência após troca de revisão/instância, refresh após expiração, revogação e dois usuários antes de promover Firestore.
- Obter aprovação humana específica para merge, release, nova interação upstream, código institucional e recursos Cloud.

Veja [rastreabilidade](TRACEABILITY.md), [validação](../docs/VALIDATION.md) e [avaliação independente](INDEPENDENT_AUDIT.md) para o critério de passagem.
