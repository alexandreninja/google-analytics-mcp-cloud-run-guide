# Validação e evidência

[English](en/VALIDATION.md) · [Auditoria](../quality/README.md) · [Roteiro](getting-started/DEPLOY.md)

## O que foi verificado

| Escopo | Resultado observado |
|---|---|
| Upstream público fixado | Instalação em CPython 3.12.14 e 32 testes upstream aprovados via `python -m unittest discover --buffer -s tests -p '*_test.py'` em checkout separado sem credenciais Google fornecidas. |
| Smoke HTTP local | Servidor oficial em loopback com credenciais fictícias. Descoberta retornou 200 e issuer equivalente com normalização de barra final. Requisição anônima retornou 401 com desafio Bearer. |
| Preparo da fonte | O script clonou em diretório novo e confirmou o SHA fixado. |
| Docker oficial local | Engine 29.8.0, tag `google-analytics-mcp-guide-local:5131882`. Build concluído, UID 10001, descoberta 200 e desafio MCP 401 no container com rede desabilitada. |
| Patch documental | `git apply --check` aprovado contra o commit oficial fixado. |
| Scripts do guia | Sintaxe Bash, plano sem Cloud e recusas de parâmetros fora do laboratório, além da sintaxe de 18 blocos Bash nos guias, verificadas por `bash scripts/test-lab.sh`. |
| Retrospectiva histórica | 85 testes em execução configurada com memória, mais dois ensaios Firestore 6/6 com registros sintéticos e dois objetos de storage no mesmo processo. Imagem ativa e 11 arquivos de fonte correlacionados na auditoria daquele ambiente. |

O Dockerfile oficial foi construído em Linux local. Deploy em projeto novo, login de cliente remoto e consulta GA4 do novo guia permanecem pendentes. Descoberta e resposta anônima têm um roteiro próprio. Essas verificações não substituem autorização real. Para o experimento, continuam pendentes continuidade após troca de instância/revisão, refresh após expiração, isolamento, múltiplas instâncias, falhas de Firestore e recuperação operacional.

A validação local e a evidência histórica sustentam a revisão documental. O roteiro Cloud a seguir é uma referência para o leitor em ambiente autorizado. [Critérios da candidata](../quality/RELEASE_READINESS.md)

## Reproduzir localmente

~~~bash
npm ci
npm test
npm run test:shell
npx --no-install playwright install chromium
npm run render
npm test
~~~

Use Node 24 LTS ou compatível e Bash. No Windows, execute os comandos de shell no Git Bash ou no WSL configurado. O primeiro comando baixa dependências públicas. O render gera os PNGs a partir das fontes HTML/CSS locais. Registre versão do navegador, resultados e limitações; para a auditoria visual, valide os 22 PNGs em desktop e no tamanho de leitura móvel.

Para repetir o build local após preparar a fonte, use Docker:

~~~bash
docker build --tag google-analytics-mcp-guide-local:5131882 "$SOURCE_DIR"
docker run -i --rm --network none --entrypoint python google-analytics-mcp-guide-local:5131882 - < tests/upstream-container-smoke.py
~~~

## Roteiro de homologação em ambiente autorizado

| Caso | Evidência requerida |
|---|---|
| Build, revisão, descoberta e desafio | SHA, digest, revisão pronta, descoberta com issuer correspondente e 401 Bearer sem token. |
| Cadastro, autorização e consulta de leitura | Cliente de teste, estado da sequência, listagem MCP e consulta mínima bem-sucedida em propriedade autorizada, com resultados anonimizados. |
| Continuidade e renovação | Troca observada da instância/revisão, mesma autorização, expiração de access token e grant de refresh comprovado por metadados. |
| Concorrência e revogação | Consumo único, operação vencedora no storage, rejeição após revogação local e comportamento com falha Google. |
| Isolamento e indisponibilidade | Dois usuários com propriedades disjuntas, duas réplicas em teste, erros de backend classificados, nenhum dado real no relatório. |

Use a [matriz do candidato](../quality/TRACEABILITY.md) para conferir testes realizados, simulações e pendências.
