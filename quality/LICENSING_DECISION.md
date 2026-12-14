# Decisão de licenciamento · guia aprovado; adaptação privada

**Registro de 14/12/2026:** Alexandre Carvalho Ribeiro Costa autorizou MIT (copyright 2026) exclusivamente para materiais originais sob seus direitos de publicação, preservando Apache-2.0 e avisos aplicáveis aos derivados. Autorizou a publicação documental e determinou manter o patch experimental privado. Consulte [MIT](../LICENSE), [Apache-2.0](../LICENSE.Apache-2.0) e [avisos](../THIRD_PARTY_NOTICES.md). Os registros históricos abaixo preservam o contexto da decisão; nenhuma autorização de redistribuição da adaptação foi concedida.

**Decisão solicitada aos titulares:** aprovar, restringir ou recusar a redistribuição dos arquivos abaixo e escolher a licença dos materiais originais do guia. O sprint produziu uma cópia restrita para decisão e preservou a branch pública sem o código institucional.

| Origem no diff recuperado | Arquivos | Tratamento antes de qualquer envio |
|---|---|---|
| Arquivos do upstream com modificações da adaptação | `Dockerfile`, `analytics_mcp/oauth.py`, `analytics_mcp/server.py`, `noxfile.py`, `pyproject.toml`, `tests/multi_tenant_test.py` | Preservar a licença Apache-2.0 e avisos originais, marcar mudanças relevantes e obter anuência sobre as contribuições institucionais. |
| Arquivos novos na árvore histórica | `analytics_mcp/oauth_storage.py`, `tests/oauth_hardening_test.py`, `tests/oauth_persistence_test.py`, `tests/oauth_storage_test.py`, `OAUTH_PERSISTENCE.md` | Confirmar autoria e direitos de cada contribuição. A condição de arquivo novo no Git não estabelece autoria exclusiva nem licença. Revisar cabeçalhos e proveniência de trechos no ambiente privado. |
| Materiais originais do guia | Textos PT/EN, scripts, HTML/CSS, PNGs e relatórios próprios | Titular do guia decide licença e confirma direitos sobre as artes e contribuições. A licença MIT do guia Ads não se estende automaticamente ao guia Analytics. |
| Proposta documental atual | `patches/0001-clarify-native-oauth-state.patch` | Patch sobre README público separado da adaptação. Antes de propor upstream, confirmar autorização e CLA. |

A revisão-base do servidor declara Apache-2.0. A obrigação de preservar avisos e fornecer a licença quando aplicável decorre dos termos upstream, enquanto a possibilidade de publicar código institucional ou materiais originais depende de seus titulares. A presença de um repositório público ou de uma issue aberta não resolve essa autorização. Este registro descreve a evidência técnica para decisão pelos responsáveis, incluindo a verificação do status do CLA do contribuidor aplicável. [Licença do servidor oficial](https://github.com/googleanalytics/google-analytics-mcp/blob/1076b11af612cb3246c93e8cc513215396df3b5e/LICENSE) · [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) · [Contribuição upstream](https://github.com/googleanalytics/google-analytics-mcp/blob/513188263ec7c0d5290fcbb868bc0523a2753c16/CONTRIBUTING.md)

## Alternativas e riscos

| Alternativa | Resultado e riscos |
|---|---|
| Manter revisão interna | Preserva proveniência; permite homologação isolada com autorização interna específica; evita redistribuição. |
| Autorizar contribuição incremental | Primeiro contrato e testes, depois backend opcional se houver interesse. Exige autorização dos titulares sobre o recorte, revisão de segurança, secret scan e CLA aplicável. |
| Autorizar patch integral para reprodução pública | Exige autorização explícita de todos os arquivos e licença. Traz riscos de divulgações acidentais, aparentar endosso oficial e antecipar garantias de segurança ou persistência. |
| Publicar apenas evidências e design | Mantém a proposta verificável e sem código institucional. A reprodução externa depende de um artefato instalável que os titulares venham a aprovar. |

## Dossiê sanitizado para decisão

O inventário acima delimita os 11 caminhos a revisar com o patch integral privado sobre `1076b11af612cb3246c93e8cc513215396df3b5e`. Vincule a decisão aos hashes SHA-256 do patch e de cada arquivo no manifesto privado já recuperado. Arquive com esse manifesto a prova de reaplicação e a comparação com a fonte do build, os avisos upstream e a revisão de segurança. O log unitário e a origem privada do build permanecem restritos.

| Decisão | Proposta e registro necessário |
|---|---|
| Materiais originais do guia | Avaliar MIT. O titular deve autorizar a licença para os textos, scripts, HTML/CSS, PNGs e relatórios sob seus direitos. |
| Derivados do servidor oficial | Preservar Apache-2.0 e os avisos aplicáveis. Identificar alterações e confirmar direitos sobre as contribuições institucionais. |
| Novos arquivos da adaptação | Confirmar autoria e licença aplicável por contribuição antes de qualquer proposta de distribuição. |
| Aprovação de divulgação | Registrar aprovar, restringir ou recusar, com os caminhos e hashes exatos, titulares, licença, avisos, propósito, destinatário, canal e responsável. Alterações de arquivo, hash, escopo ou canal exigem nova decisão. |

Estes registros formam a parte compartilhável da revisão. O manifesto e o código continuam no ambiente privado. A decisão sobre o guia, a redistribuição, o CLA e o envio de uma proposta upstream têm escopos próprios. O guia mantém a arquitetura oficial descrita e a implementação experimental bem delimitada. [Proveniência e reprodução](FIRESTORE_PUBLICATION_READINESS.md)
