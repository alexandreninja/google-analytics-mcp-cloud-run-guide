# Primeiros conceitos e terminal

[English](../en/guides/CONCEPTS.md) · [Pré-requisitos](../getting-started/PREREQUISITES.md)

| Termo | O que significa aqui |
|---|---|
| Terminal, Bash e Cloud Shell | Terminal recebe comandos de texto. Bash é a linguagem desses comandos. Cloud Shell fornece um Bash no navegador. |
| Diretório e variável | Diretório é uma pasta. `pwd` mostra a pasta atual, `ls` mostra seus arquivos, `cd PASTA` entra nela. `"$PROJECT_ID"` lê uma variável, com aspas para manter o valor inteiro. |
| Git e commit | Git registra versões. `git clone URL` cria uma cópia e `git rev-parse HEAD` mostra o identificador exato da versão. |
| MCP, STDIO e Streamable HTTP | MCP padroniza a descoberta e uso de ferramentas. STDIO liga o cliente a um processo local. Streamable HTTP usa um endpoint remoto como `/mcp`. |
| OAuth e issuer | OAuth permite que a pessoa autorize o cliente a agir com escopos definidos. O issuer identifica o servidor de autorização. |
| Callback e token | O callback recebe a resposta do Google. Access token permite chamadas por tempo limitado. Refresh token viabiliza renovação enquanto válido. |
| Cloud Run e revisão | Cloud Run executa containers. Uma revisão guarda uma versão imutável do template. Uma revisão pode iniciar novos processos. |
| Secret Manager | Guarda segredos e versões. A identidade de execução só deve ler o segredo de que precisa. |
| Firestore | Banco gerenciado considerado para estado OAuth persistente. A implantação oficial deste guia usa memória. |
| IAM e propriedade GA4 | IAM governa acesso aos recursos Cloud; a propriedade GA4 tem permissões próprias de Analytics. |

**Pratique sem criar recursos.** Abra o Cloud Shell, rode `pwd` e depois `git --version`. Você deve ver um caminho e uma versão. Quando um comando pedir input, leia o texto antes de responder. Não copie `<PLACEHOLDER>` literalmente, nem cole saídas com tokens ou dados reais. Cada etapa do [guia](../getting-started/DEPLOY.md) explica o resultado esperado e quando parar.
