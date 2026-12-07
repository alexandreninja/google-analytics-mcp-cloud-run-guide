# Relatório de acessibilidade

**Snapshot da revisão inicial:** `a21d857283950e85f6be0053c58f3c402d71cd86`

**Escopo:** a revisão inicial leu HTML, CSS, Markdown e 22 PNGs locais. O acompanhamento implementou reflow no HTML/CSS de origem e atualizou este relatório. Nenhum serviço Cloud foi acessado e nenhum PNG foi alterado.

## Método e resultados

O HTML foi aberto localmente com Playwright 1.61.1 e Chromium 149.0.7827.55. Foram conferidas as 11 artes em português e inglês em 320 × 844 e 390 × 844; a capa e as peças sociais foram rerenderizadas temporariamente nas dimensões próprias, e as oito artes editoriais em 1600 × 900. Os 22 PNGs de publicação mantiveram os mesmos SHA-256, e a saída desktop temporária foi idêntica byte a byte aos PNGs atuais. A validação dos arquivos encontrou 22 PNGs com assinatura e dimensões esperadas: 2 de 1600 × 520, 16 de 1600 × 900 e 4 de 1280 × 640.

| Área | Resultado observado | Limite |
|---|---|---|
| HTML e idiomas | As 22 variantes carregaram; cada uma tem um `h1` e o atributo `lang` correto (`pt-BR` ou `en`). O texto é DOM real, não um canvas. Os conectores decorativos estão marcados `aria-hidden`. | A estrutura pula de `h1` para `h3`; rótulos de seção importantes são `div`, não cabeçalhos. A página gerada não tem links, controles ou paradas de teclado. Não foi usado leitor de tela. |
| PNGs e texto alternativo | As 18 inclusões Markdown de PNG têm texto alternativo não vazio. Os textos resumem o assunto; as páginas também contêm instruções em texto. | As quatro artes sociais não são incluídas como imagens Markdown; a tabela de recursos as liga com o rótulo genérico “PNG” e sugere texto alternativo. Uma arte aberta sozinha não leva uma descrição acessível junto. Os resumos não descrevem cada etapa dos diagramas. |
| Desktop e recorte | Nas 22 variantes, não houve texto fora da prancheta em 1600 × 900. | Não foi feita avaliação visual formal de cada estado com ampliação nem avaliação por tecnologia assistiva. |
| Mobile | Em 320 × 844 e 390 × 844, as 22 variantes refluem sem `transform: scale()`. Fluxos e cartões ficam em coluna; a menor fonte computada é 12 px; as 22 permitem rolagem vertical, sem overflow horizontal nem retângulos de texto fora da tela. O hash contínuo no diagrama upstream também quebra em telas estreitas. | Checks automatizados em Chromium; não foram feitos testes em aparelhos físicos, com leitor de tela ou em outras larguras. O tamanho de texto computado não certifica legibilidade ou conformidade WCAG. |
| Contraste | Um cálculo de referência de 12 cores de texto contra quatro pontos escuros opacos da base encontrou razão mínima aproximada de 6,1:1 (`#89a2bf` sobre `#11162b`). Os pares amostrados superam 4,5:1. Rota oficial e proposta experimental também têm rótulos textuais, não dependem só de cor. | Há gradientes e camadas translúcidas; não foi calculada toda combinação final de pixels. Este rastreio não é uma auditoria de conformidade WCAG. |
| PT/EN | As 11 artes carregaram em ambos os idiomas e expuseram `lang` correspondente. Os nomes e textos Markdown de imagens incorporadas estão localizados. | Não houve revisão editorial independente por falante bilíngue nem teste de compreensão com participantes. |

## Melhorias recomendadas

1. **Concluída — legibilidade móvel.** Em larguras de até 600 px, a fonte HTML remove a escala da prancheta, empilha fluxos e cartões, mantém texto a partir de 12 px e permite rolagem vertical. A verificação cobriu 320 px e 390 px; os PNGs de publicação permanecem intactos.
2. **Prioridade alta — equivalência textual.** Manter a versão DOM como conteúdo de leitura no navegador e associar às artes um resumo que explique a sequência e as distinções essenciais. Para peças sociais, usar um texto de link que descreva cada arte, além da sugestão de alt já listada no catálogo.
3. **Prioridade média — semântica.** Tornar rótulos de seção cabeçalhos `h2`, ajustar os cabeçalhos seguintes para uma hierarquia contínua e marcar listas e sequências com elementos semânticos quando fizer sentido.
4. **Prioridade média — verificar com tecnologia assistiva.** Repetir a navegação por teclado e validar pelo menos um leitor de tela no HTML gerado e nas páginas Markdown; incluir contraste sobre as cores compostas e teste de zoom/reflow. Registrar navegador, leitor e versão.

## Limites desta revisão

Os checks foram locais, no HTML/CSS fixado, em Chromium e em viewports simulados. Não houve auditoria Axe/WCAG, dispositivo físico, leitor de tela, pesquisa com usuários, verificação da URL pública ou implantação. A descrição de contraste é uma triagem dos valores CSS, não um certificado. O protocolo para futura avaliação humana está em [HUMAN_ONBOARDING_PROTOCOL.md](HUMAN_ONBOARDING_PROTOCOL.md); nenhuma sessão humana foi executada neste relatório.
