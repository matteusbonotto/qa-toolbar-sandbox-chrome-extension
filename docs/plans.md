# Planos e catálogo de recursos — QA Toolbar Sandbox

## Fonte única de verdade

Não existe um catálogo separado por aplicação. As três pontas leem a mesma origem:

- **`plans`** (Postgres) — os 4 planos, chave técnica + nome público.
- **`features`** + **`plan_features`** — cada ferramenta com feature flag, e o valor por plano.
- **`stripe_prices`** — preço mensal/anual real, sincronizado com o Stripe (a Landing nunca
  hardcoda preço; corrigido nesta sessão o único ponto que ainda calculava desconto anual fora
  dessa fonte, ver `CHECKLIST_BUGFIX_PASS2.md`).
- **`apps/extension/src/lib/storage.js`** (`FEATURE_REGISTRY`) — cada ferramenta pinnable da
  barra, com a `planFeature` correspondente (ou `null` se não é gated).

Mudar disponibilidade de uma ferramenta é feito em **um lugar** — Admin → Feature flags — e
propaga para a extensão via `access-status` (cache local de até ~30s).

## Os 4 planos (chave técnica → nome público)

| Chave | Nome público | Papel |
|---|---|---|
| `smoke-test` | Smoke Test | Grátis — avaliação inicial, novos usuários |
| `regression-runner` | Regression Runner | Entrada paga |
| `root-cause-analyst` | Root Cause Analyst | Recomendado (marcado como tal na Landing) |
| `release-manager` | Release Manager | Topo — todas as ferramentas |

## Matriz de ferramentas gated por plano

(Fonte: `plan_features` via `FEATURE_REGISTRY`/`SCHEMA_N_TOOLS`. A maioria das ferramentas da
barra **não** é gated — está disponível em todo plano; só as listadas abaixo variam.)

| Ferramenta | Smoke Test | Regression Runner | Root Cause Analyst | Release Manager |
|---|---|---|---|---|
| Contador de caracteres | ✓ | ✓ | ✓ | ✓ |
| Multiclick | ✓ | ✓ | ✓ | ✓ |
| Validador de campos | — | ✓ | ✓ | ✓ |
| Auto preenchimento | — | ✓ | ✓ | ✓ |
| Macro Studio | — | — | ✓ | ✓ |
| Gravador de Passos | — | — | ✓ | ✓ |
| Key View | — | — | — | ✓ |
| Capturar Elementos | — | — | ✓ | ✓ |
| Multi Testador (`multiTester.enabled`) | — | — | — | ✓ |

Sessão de Teste e Report Builder (adicionados nesta sessão) **não são gated** — disponíveis em
todos os planos, incluindo o gratuito, por decisão consciente: são fluxo de trabalho, não
diferencial comercial pontual.

## Sobre os nomes dos planos (recomendação, não aplicada)

Os nomes (`Smoke Test`, `Regression Runner`, `Root Cause Analyst`, `Release Manager`) soam como
**papéis/personas técnicas de QA**, não como uma progressão comercial óbvia (tipo
Free/Pro/Team/Enterprise). Isso pode:

- confundir quem só quer saber "qual é o mais barato que resolve meu problema";
- funcionar muito bem, por outro lado, como diferenciação de marca para o público QA específico
  (são nomes que fazem sentido pra quem já testa software, e reforçam o posicionamento do
  produto como "workspace de QA", não uma ferramenta genérica).

**Não renomeei nada** — é uma decisão de produto/marketing, não um bug, e nomes de plano afetam
assinantes existentes (checkout, faturas, comunicação já enviada). Se decidir revisar, o caminho
seguro é manter a `chave` técnica (`smoke-test` etc.) estável no banco e só trocar `plans.name`
(o texto exibido), preservando qualquer assinatura ativa.

## Vouchers e campanhas restritos por domínio de e-mail

Regra do founder (2026-10-28): um voucher ou campanha pode ser exclusivo de uma ou mais empresas
pelo campo **"Domínios de e-mail permitidos"** no Admin (Vouchers), gravado em
`allowed_email_domains` (ex.: `{mblabs.com.br}`, minúsculo, sem `@`, no máximo 20).

- Vazio = qualquer e-mail resgata (todos os vouchers que já existiam, como EDUFULL, seguem iguais).
- Com domínios: só resgata conta com **e-mail confirmado** cujo domínio seja **exatamente** um dos
  listados. Subdomínio não entra sozinho (`time.mblabs.com.br` precisa ser listado à parte) e
  domínios parecidos são recusados.
- Vale para os três tipos (dias, vitalício e desconto) e para voucher de uso único e campanha.
- Recusa: HTTP 409 `voucher_domain_not_allowed` em `voucher-redeem` e `checkout-create-session`;
  `voucher-preview` informa `allowedEmailDomains` antes do login para a Landing avisar
  "Exclusivo para e-mails @mblabs.com.br".
- Motivo e detalhes de segurança: `docs/security.md` (Backend, item do voucher por domínio).

## Preços em várias moedas (D-0006, 2026-12-28)

Conta Stripe: Squidev (BR, moeda padrão brl). A mesma conta tem outros produtos (Condonotto);
os scripts só tocam produtos com `metadata.qts_plan_key` e só o webhook cuja URL é exatamente
`https://<ref>.supabase.co/functions/v1/stripe-webhook`.

| Plano | BRL mês / ano | USD mês / ano | EUR mês / ano |
|---|---|---|---|
| `regression-runner` | 19 / 182 | 5 / 48 | 5 / 48 |
| `root-cause-analyst` | 39 / 374 | 9 / 86 | 9 / 86 |
| `release-manager` | 69 / 662 | 15 / 144 | 15 / 144 |

Anual = 20% de desconto sobre 12 meses, arredondado para inteiro.

- **Um Price por plano/ciclo** (catálogo `qts-2026-12`, `scripts/bootstrap-stripe-catalog.mjs`):
  moeda base brl + `currency_options[usd|eur]`. O mesmo `provider_price_id` serve as três moedas,
  então `stripe-webhook` continua mapeando assinatura para plano só pelo price id.
- **Banco:** `stripe_prices.currency`/`amount_minor` = moeda base; `stripe_prices.currency_amounts`
  = outras moedas, ex. `{"usd": 500, "eur": 500}` (chave ISO minúscula, centavos inteiros > 0,
  validado por `valid_currency_amounts`). `checkout_sessions.currency` guarda a moeda da sessão;
  `payment_events.currency` já vinha do evento do Stripe.
- **Landing:** moeda pela região do idioma do navegador (`pt-BR` -> BRL, país do euro -> EUR,
  resto -> USD); sem região no idioma, usa o fuso horário. O seletor R$ / US$ / € (radiogroup)
  salva a escolha em `localStorage` (`qts:pricing-currency`) e ela vence a detecção. O seletor só
  aparece quando todos os planos pagos têm a moeda. Código: `apps/landing/src/lib/currency.ts`.
- **Checkout:** `checkout-create-session` aceita `currency` opcional (`brl|usd|eur`); sem ele
  (extensão publicada, LP em cache) cobra na moeda base. Moeda sem valor no Price: 409
  `currency_not_available`. Voucher de valor fixo (`amount_off`, sempre brl hoje) em outra moeda:
  409 `voucher_currency_mismatch`; voucher percentual e desconto de recompensa valem em qualquer moeda.
- **Admin:** MRR estimado separado por moeda (moeda da última fatura paga da assinatura).

Atualizar price ids/valores depois de rodar o catálogo (SQL editor ou service role; o script
imprime estas linhas prontas no stderr):

```sql
select public.configure_stripe_price('regression-runner', 'monthly', 'price_...', 1900, '{"usd":500,"eur":500}'::jsonb);
select public.configure_stripe_price('regression-runner', 'yearly', 'price_...', 18200, '{"usd":4800,"eur":4800}'::jsonb);
select public.configure_stripe_price('root-cause-analyst', 'monthly', 'price_...', 3900, '{"usd":900,"eur":900}'::jsonb);
select public.configure_stripe_price('root-cause-analyst', 'yearly', 'price_...', 37400, '{"usd":8600,"eur":8600}'::jsonb);
select public.configure_stripe_price('release-manager', 'monthly', 'price_...', 6900, '{"usd":1500,"eur":1500}'::jsonb);
select public.configure_stripe_price('release-manager', 'yearly', 'price_...', 66200, '{"usd":14400,"eur":14400}'::jsonb);
```

Trocar o price id de uma linha faz `stripe-webhook` recusar eventos de assinaturas presas ao
price antigo ("unauthorized price"). Só troque quando não houver assinatura ativa no price antigo.

**Pendente do founder (IVA na UE):** Stripe Tax não está disponível para conta BR, então nada
calcula nem recolhe IVA automaticamente. Venda em EUR para consumidor final na UE (B2C) exige
IVA do país do cliente, normalmente pelo regime OSS não-União (registro em um Estado-membro e
declaração trimestral). Até essa decisão, o preço em EUR é cobrado sem IVA destacado.

## Regras já em vigor (não usar dark patterns)

- Não cobrar para excluir dados (fluxo LGPD já implementado, `account-delete`).
- Não bloquear exportação do próprio usuário.
- Não anunciar "ilimitado" com limite oculto.
- Mudança de plano nunca quebra assinante existente sem grace period e comunicação — ver
  `docs/PENDENCIAS_USUARIO.md` para o histórico de mudanças já comunicadas.
