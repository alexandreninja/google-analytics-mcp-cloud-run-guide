# Validação visual do candidato

Direção de arte baseada na hierarquia e nos tons navy do guia Ads. A implementação HTML/CSS usa realces em laranja e mantém a distinção entre caminho oficial e proposta. O pipeline usa Chromium para renderizar e capturar PNG. Não usa SVG, recursos remotos nem fonte de ícones.

| Lote | Variantes e dimensões |
|---|---|
| Capa | PT e EN, 1600 × 520 |
| Arquitetura, OAuth, estado, ciclo, segredos, deploy, diagnóstico e upstream | PT e EN para cada conceito, 1600 × 900 |
| Artes sociais GitHub e LinkedIn | PT e EN por canal, 1280 × 640 |

**Execução.** Playwright 1.61.1 e Chromium 149.0.7827.55 no Windows, com viewport de saída nas dimensões de cada layout. Os 22 PNGs foram capturados, decodificados e medidos. Os 22 layouts passaram na verificação mobile de 390 × 844, sem overflow horizontal conforme teste. Um segundo render, na mesma configuração, reproduziu os 22 SHA-256. Nenhuma igualdade binária entre sistemas operacionais foi presumida.

**Inspeção.** A especialista de design abriu e inspecionou os 22 PNGs PT/EN individualmente. A revisão tratou cortes, sobreposições, margens, alinhamento, tipografia e contraste visual. Após a primeira passagem, revisou a capa e a composição social e refez a captura. O orquestrador conferiu em escala integral a capa PT, persistência EN, deploy PT e social LinkedIn EN. Veja o [catálogo](../docs/assets/README.md). Os documentos dão textos alternativos contextualizados. Para uso em dispositivos estreitos, o texto equivalente está nas seções Markdown; o PNG pode ser aberto em tamanho maior. Nenhuma auditoria formal de conformidade WCAG ou pesquisa com usuários foi executada.

**Reprodução.** Rode `npm ci`, `npx --no-install playwright install chromium` e `npm run render`. Confira `npm test`. Use [HTML](../docs/assets/source/index.html) com parâmetros `?asset=cover&lang=pt` para inspecionar variantes.
