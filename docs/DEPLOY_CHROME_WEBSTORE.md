# Publicar na Chrome Web Store por script/CI

## Atualização das instalações antigas

Quando uma versão com número maior é aprovada e publicada no mesmo item da Chrome Web Store,
o próprio Chrome distribui a atualização automaticamente às instalações existentes. Normalmente
ele verifica na inicialização e depois periodicamente; a aplicação pode ocorrer quando a extensão
fica ociosa ou após reiniciar o navegador.

Ao receber a atualização, a extensão agora:

- preserva e normaliza o workspace antigo pelo schema atual;
- grava a versão anterior e a nova versão localmente;
- mostra o selo `NEW` no ícone;
- adiciona “Atualizado para a versão X” ao sino da toolbar;
- exibe um resumo traduzido das novidades na toolbar ou nas Configurações;
- remove o selo somente depois da confirmação do usuário.

Instalações carregadas manualmente com **Carregar sem compactação** são ambientes de desenvolvimento
e não recebem atualização da Chrome Web Store. Elas devem ser atualizadas pelo pacote de teste e
pelo botão **Atualizar** de `chrome://extensions`.

Antes de cada release, revise o conteúdo de `releaseNotesCopy()` em `toolbar.js` e
`showPendingReleaseNotes()` em `options.js`, para que o resumo corresponda à versão publicada.

Automatiza o que hoje é feito manualmente arrastando o `.zip` no painel do desenvolvedor
(`chrome.google.com/webstore/devconsole`), usando a [Chrome Web Store Publish API](https://developer.chrome.com/docs/webstore/using-api)
oficial do Google. Nunca cria um item novo: o alvo é sempre o item já publicado
(`ddaapjklnfjhjigeglgmjmadjnmdodfe`), a menos que você passe `--extension-id` explicitamente.
A revisão humana da Google continua acontecendo do mesmo jeito — isso só troca "arrastar o
arquivo" por "rodar um comando".

## Configuração única (feita por você, uma vez)

Precisa ser feita pela conta Google que é dona do item na Store. Nenhum desses passos pode ser
automatizado por mim — é uma autorização OAuth real, feita no seu navegador, com a sua conta.

1. Abra o [Google Cloud Console](https://console.cloud.google.com/) e crie (ou reaproveite) um
   projeto.
2. Em **APIs e serviços → Biblioteca**, ative a **Chrome Web Store API**.
3. Em **APIs e serviços → Tela de consentimento OAuth** (ou "Google Auth Platform → Público-alvo"),
   configure como "Externo" e clique em **Publicar app** para o status ficar **Em produção**.
   Não deixe em "Teste": nesse modo o Google revoga o refresh token a cada 7 dias, e foi isso que
   derrubou a publicação de 2026-10-14 (`invalid_grant` / "Bad Request"). Não precisa enviar o app
   para verificação; ao autorizar, o Google mostra "app não verificado", basta clicar em Avançado e
   depois em Acessar.
4. Em **APIs e serviços → Credenciais → Criar credenciais → ID do cliente OAuth**, escolha o tipo
   **"App para computador" (Desktop app)** — não use "Aplicativo da Web". Copie o **Client ID** e o
   **Client Secret** gerados.
5. Na pasta do projeto, rode `npm run chrome-webstore:renew`. Ele pede o Client ID e o Client
   Secret (cole quando pedir, sem `<>`), abre o navegador para você autorizar com a conta dona da
   extensão, confere na própria Store que a conta é dona do item e grava os três secrets no GitHub
   via `gh`, sem exibir o token. Depois, rode a Action **Check Chrome Web Store credentials** para
   confirmar no CI. (`npm run chrome-webstore:oauth-setup` é a variante que só imprime o token.)
6. Se preferir guardar manualmente, os três valores são (`CHROME_WEBSTORE_CLIENT_ID`, `CHROME_WEBSTORE_CLIENT_SECRET`,
   `CHROME_WEBSTORE_REFRESH_TOKEN`):
   - localmente, em `.env.edge.local` (já ignorado pelo Git) para rodar via `--env-file`;
   - e/ou como **GitHub Actions repository secrets** (`Settings → Secrets and variables →
     Actions`) com esses mesmos três nomes, para o workflow funcionar.

Com o app OAuth **Em produção**, o refresh token não expira por tempo (só se você revogar o
acesso em `myaccount.google.com/permissions`, trocar a senha da conta Google ou ficar 6 meses sem
usá-lo). Em modo "Teste" ele expira em 7 dias. Se a publicação falhar com `invalid_grant`, rode
`npm run chrome-webstore:renew` de novo. O job de publicação checa as credenciais logo no início
(`--check-credentials`), então esse erro aparece em segundos, não depois do smoke.

## Seguro a cada merge em `main`

O workflow `chrome-store-package.yml` dispara em todo `push` em `main` que toque a extensão. Ele
gera o artefato de produção, mas **não envia nada automaticamente à Chrome Web Store**. A promoção
é manual para impedir que código ainda em avaliação chegue aos usuários por engano.

Pré-requisito: os três repository secrets (`CHROME_WEBSTORE_CLIENT_ID`,
`CHROME_WEBSTORE_CLIENT_SECRET`, `CHROME_WEBSTORE_REFRESH_TOKEN`) precisam estar configurados em
**Settings → Secrets and variables → Actions** antes da primeira publicação manual. Um push ou
merge comum não usa esses segredos e nunca envia o pacote à Store.

## Publicação manual depois da aprovação

No GitHub Actions, execute `Build Chrome Web Store package` somente na branch `main` e digite
`PUBLICAR PRODUCAO`. O job usa o environment protegido `production`; configure revisores
obrigatórios em `Settings → Environments → production` para obter uma segunda confirmação.

Uso local, também restrito à `main` e com confirmação explícita:

- **Local, só enviar como rascunho**:
  ```
  npm run release:chrome:upload
  ```
- **Local, enviar e já mandar para revisão/publicação**:
  ```
  npm run release:chrome:publish
  ```
- **Pelo GitHub Actions**: workflow `Build Chrome Web Store package` → *Run workflow* → branch
  `main` → confirmação `PUBLICAR PRODUCAO` → opcionalmente enviar para revisão.

Tanto os scripts locais quanto o job de CI rodam os scanners de segurança (`security:repo`,
`security:extension`) e o smoke em Chrome real (`test:chrome`) antes de empacotar e enviar — nada
é enviado se algum desses passos falhar. Veja também o guia para iniciantes
[`AMBIENTES_TESTE_E_PRODUCAO.md`](./AMBIENTES_TESTE_E_PRODUCAO.md).

## Se algo der errado

- Erro `CHROME_WEBSTORE_*obrigatórios`: variáveis não configuradas no ambiente/CI — repita o
  passo 6 acima.
- Erro no `chrome-webstore-oauth-setup.mjs` dizendo que não veio `refresh_token`: normalmente
  significa que essa conta já autorizou esse client antes e o Google não reemite por padrão;
  revogue o acesso em `myaccount.google.com/permissions` e rode de novo (o script já pede
  `prompt=consent` para evitar isso na maioria dos casos).
- Erro de `uploadState` diferente de `SUCCESS`: o corpo do erro (`itemError`) vem impresso no
  terminal com o motivo exato reportado pela Store (ex.: manifest inválido, permissão nova sem
  justificativa etc.).

## Plano B: publicar sem GitHub Actions

Use quando o Actions estiver sem minutos ou falhando. Tudo roda na sua máquina, na branch `main`:

1. `git checkout main && git pull`
2. Confira se o token ainda vale: `node scripts/publish-chrome-webstore.mjs --needs-publish --env-file .env.edge.local`.
   Erro `invalid_grant` significa token expirado: rode `npm run chrome-webstore:renew` e autorize de novo.
3. Envie como rascunho: `npm run release:chrome:upload -- --env-file .env.edge.local`
   (ou `release:chrome:publish` para já mandar para revisão). O argumento depois de `--` vai para o
   script de envio, que é o último passo da cadeia.
4. Se o envio pela API falhar, gere o pacote com `npm run package:extension` e suba
   `artifacts/chrome-web-store-package.zip` à mão no painel do desenvolvedor da Chrome Web Store.

Para o token parar de expirar a cada 7 dias, mude a tela de consentimento OAuth do Google Cloud de
"Testing" para "In production".

## Reenvio quando a Store esta ocupada

A Store recusa upload novo enquanto a versao anterior esta em revisao. O workflow de producao usa `--defer-if-pending`: nesse caso ele termina sem falha e o workflow `chrome-store-retry.yml` (só manual desde 2026-12-28) confere com `--needs-publish` se a versao da main e maior que a da Store e dispara o envio de novo, ate a Store aceitar. Para furar a fila, cancele a revisao pendente no painel da Chrome Web Store (nao ha cancelamento pela API v1.1 usada aqui).
