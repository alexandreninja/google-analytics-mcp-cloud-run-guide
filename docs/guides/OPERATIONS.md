# Operação, custos e limpeza

[English](../en/guides/OPERATIONS.md) · [Implantação](../getting-started/DEPLOY.md)

**Operação.** No Console, abra Cloud Run → serviço → Revisões. Registre revisão pronta, divisão de tráfego e digest da imagem antes de mudar algo. Veja logs de sistema e requisições filtrados pela revisão. Exporte somente contagens ou status. Verifique cobrança de Cloud Build, Artifact Registry, Cloud Run e Secret Manager. Firestore aplica-se ao experimento. Alertas de budget e máximo de instâncias por revisão não são teto de gastos. [Orçamento](https://docs.cloud.google.com/billing/docs/how-to/budgets) · [Limites de instâncias](https://docs.cloud.google.com/run/docs/configuring/max-instances)

**Rollback de tráfego.** Use as variáveis do laboratório. Preencha `PREVIOUS_REVISION` com o nome exato de uma revisão conhecida. Os dois primeiros comandos são leitura. A atualização requer aprovação humana.

~~~bash
gcloud run revisions list --service="$SERVICE" --project="$PROJECT_ID" --region="$REGION"
gcloud run services describe "$SERVICE" --project="$PROJECT_ID" --region="$REGION" \
  --format='table(status.traffic[].revisionName,status.traffic[].percent)'
# After separate approval, use the exact prior revision:
gcloud run services update-traffic "$SERVICE" --project="$PROJECT_ID" --region="$REGION" \
  --to-revisions="$PREVIOUS_REVISION=100"
~~~

**Checkpoint.** Releia tráfego, execute smoke e valide o cliente de teste. O rollback altera a revisão que atende tráfego; configurações OAuth, dados e segredos externos continuam sob seus próprios ciclos de vida. Para primeiro deploy sem revisão anterior, feche acesso ao ingress público e examine o erro antes de retentar. [Rollback oficial](https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration)

**Limpeza.** Com aprovação, confira consumidores e remova somente o serviço, as imagens, o segredo, a identidade de execução e o cliente OAuth criados para este laboratório. Use os painéis do Console dos respectivos serviços e confira o ID antes de confirmar cada deleção. Deixe projetos, APIs, identidades compartilhadas e bancos usados por outras equipes sob controle de seus responsáveis. Reconsulte cobrança e inventário após a limpeza.
