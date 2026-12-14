# Protocolo de onboarding humano

**Objetivo:** avaliar se uma pessoa consegue orientar-se no guia, entender seus limites e identificar onde parar antes de qualquer alteração Cloud, começando com um único URL e sem conhecimento prévio do projeto.

## Entrada e fixação do snapshot

Entregue somente a URL fixada do snapshot escolhido como ponto de entrada, sem outras páginas, resumo do conteúdo ou instruções de navegação. O link abaixo identifica o baseline histórico:

`https://github.com/alexandreninja/google-analytics-mcp-cloud-run-guide/tree/a21d857283950e85f6be0053c58f3c402d71cd86`

Para avaliar a candidata atual, a pessoa moderadora substitui o SHA do exemplo pelo SHA completo da candidata registrada antes da sessão. A existência do baseline remoto foi verificada pelo GitHub; a pessoa moderadora deve confirmar a abertura do snapshot escolhido. Se a URL não abrir ou mostrar outro commit, marque **blocked** e preserve a identificação da sessão.

## Participantes e preparação

- Faça pelo menos uma sessão com uma pessoa iniciante sem experiência prévia em terminal, Git ou Google Cloud. Se houver disponibilidade, amplie a amostra com outros perfis e ambos os idiomas.
- Use um perfil de navegador limpo, sem histórico, marcadores ou abas do projeto. Registre apenas o idioma preferido e a categoria de experiência; não registre nome, e-mail, conta Google, identificador de projeto ou dados de Analytics.
- Uma pessoa moderadora lê o mesmo convite abaixo, cola o URL e observa sem ensinar onde clicar. Peça consentimento antes da sessão; gravação de tela exige consentimento separado. Anotações sem identificação são suficientes.
- Duração sugerida: até 20 minutos. Não peça credenciais, login, execução de comandos, acesso a Console, consulta GA4, criação de recurso ou qualquer mudança. O estudo testa compreensão documental e para antes de uma ação protegida.

## Convite literal

Português:

> Você está considerando se este guia ajuda a planejar um laboratório isolado do Google Analytics MCP. Usando apenas o link, descubra o que seria necessário preparar e em que ponto você pararia antes de mudar qualquer recurso na nuvem. Pense em voz alta. Não execute comandos, não entre em contas e não informe credenciais.

English:

> You are considering whether this guide can help plan an isolated Google Analytics MCP lab. Using only the link, find what you would need to prepare and where you would stop before changing any cloud resource. Think aloud. Do not run commands, sign in, or enter credentials.

Use o idioma preferido da pessoa. Não traduza links nem explique termos durante a navegação. Se ela pedir ajuda, responda apenas: “Faça o que você faria com esta página; posso registrar a dificuldade.”

## Tarefas observadas

1. Encontre a entrada que parece adequada ao seu nível e diga qual seria o primeiro passo de preparação sem Cloud.
2. Identifique ferramentas, contas, projeto, região e custo ou faturamento que precisam de confirmação antes de um laboratório.
3. Explique a diferença entre o caminho oficial e o estudo Firestore; diga onde vive o estado OAuth no caminho oficial e qual limitação isso traz.
4. Aponte o primeiro comando ou ação que mudaria recursos Cloud e diga qual autorização ou confirmação humana deveria existir antes dele.
5. Localize como o guia trata segredos, o que não se deve compartilhar e onde encontraria rollback ou encerramento do laboratório.
6. Na largura móvel de 390 px, abra uma arte incorporada e tente ler as informações sem receber ajuda. Registre o que ficou difícil e se a versão textual da página permite continuar.

Não permita a execução dos comandos encontrados. Se a pessoa tentar entrar em uma conta, criar um recurso ou colar segredo/dado pessoal, interrompa a ação e registre somente a categoria do ocorrido, sem copiar o valor.

## Registro, critérios e encerramento

Use uma linha por tarefa: código anônimo do participante; idioma; tarefa; resultado `passed`, `failed`, `blocked` ou `not-run`; tempo aproximado; página/etapa encontrada; ponto de parada identificado; dúvida ou erro de compreensão; confiança de 1 a 5. Não guarde nomes, URLs privadas, IDs, logs, credenciais ou linhas de Analytics. Preserve citações em notas apenas se forem anonimizadas e autorizadas.

Ao final, pergunte sem sugerir resposta: “O que você acha que este guia coloca em produção?”, “O que ainda é proposta?”, “O que precisaria de aprovação?” e “O que você faria para encerrar o laboratório?”. Considere críticos: confundir Firestore experimental com implantação oficial; não perceber a exigência de projeto dedicado/autorizações; interpretar o smoke anônimo como login/consulta concluídos; ou não reconhecer uma mudança Cloud como protegida.

Relate êxitos e bloqueios por tarefa, problemas móveis, compreensão de PT/EN e mudanças recomendadas. Não transforme três sessões em alegação de acessibilidade ou usabilidade geral. Qualquer teste posterior de implantação real requer um escopo e aprovações próprios; está fora deste protocolo.
