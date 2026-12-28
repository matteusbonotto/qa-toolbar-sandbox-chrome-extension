# Guia rápido: ferramentas de QA e Macros

As ferramentas aparecem em **Tools** na barra e podem ser ativadas ou ocultadas em **Configurações → Barra e aparência**.

## Como o menu Tools está organizado (1.4.57)

Pedido do founder (2026-12-28): a extensão tinha ferramentas demais à vista e isso complicava o uso.
Nenhuma ferramenta foi removida; o menu só passou a mostrar primeiro o que se usa todo dia.

- **Essenciais** (sempre aberta): Notas, Status do teste, Relatório, Gravador de Passos, Auto
  preenchimento, Simular HTTP, Monitor de endpoint e Monitor de erros. Print e Gravação continuam
  como botões fixos na barra (no celular, dentro do Tools).
- **Avançado** (recolhido, um clique abre): as seções Evidências e relatórios, Inspeção e rede,
  Dados e formulários, Visual e layout e Ambiente com todas as outras ferramentas. O navegador
  lembra se você deixou aberto (`qtsToolsMenuAdvancedOpenV1` em `chrome.storage.local`).
- A busca procura em todas as ferramentas, inclusive nas avançadas. Atalhos fixados, atalhos de
  teclado e o tour chegam a qualquer ferramenta mesmo com o Avançado fechado.
- Teclado: setas, Home e End andam pelo menu; Esc fecha só a camada de cima (submenu de Formas,
  depois o Tools) e devolve o foco ao botão que abriu. Clique fora da barra também fecha.
- O sino de notificações só aparece quando há algo nele (erro HTTP, novidades, boas-vindas).
- Migração: é só exibição. `enabledTools`, `pinnedTools` e a ordem manual de quem já usa a extensão
  não mudam, e não houve mudança de `schemaVersion`.

## Visual e avisos (1.4.57)

- Cores padrão alinhadas à Landing: marinho `#0A1428` / `#162033` no escuro, branco no claro,
  azul da marca `#1F6DAB` (claro) / `#4C9BE8` (escuro) como cor de ação. A família "Azul" de
  Configurações passou a usar esses dois tons; as outras famílias e o tema claro/escuro continuam
  funcionando como antes. Verde, vermelho, laranja e roxo ficam só para Pass, Fail, Bloqueado e
  Limitação. Texto de interface com mínimo de 12-13px, sem caixa alta decorativa.
- Avisos (toasts) da barra: um único helper em `toolbar.js`,
  `showQaToast(mensagem, tom = "info", { actionLabel, onAction, duration })`, com tom `info`,
  `success`, `warning` ou `error`. Cartões de até 360px no canto inferior direito (esquerdo se o
  painel lateral estiver à direita, acima da barra se ela estiver embaixo, largura total no
  celular), no máximo 3 na tela, mensagens iguais se juntam, somem em 4s (erros ficam até fechar),
  pausam com mouse ou foco, `role="status"` com `aria-live="polite"` (erro usa `role="alert"`) e
  nunca pegam o foco. Configurações e popup continuam com mensagens no próprio formulário.

## Primeiro acesso (1.4.57)

1. **Entrar**: a instalação abre o site de demonstração; sem login, a barra leva para Minha conta.
2. **Perfil e onde a barra aparece**: depois do login, a janela "Como você usa o QA Toolbar?"
   (Passo 2 de 3) pergunta o perfil e se a barra deve aparecer só nos sites salvos (padrão) ou em
   todos os sites (usa a opção de escopo que já existia; nenhuma permissão nova).
3. **Tour rápido de 4 balões**: Pass e Fail, Print, menu Tools e Relatório. Só começa depois que a
   janela do passo 2 fecha (antes os dois abriam juntos e a janela cobria o tour). Pular não abre o
   tour de Configurações. O tutorial completo continua em **Configurações → Tutorial**.

Para usar no seu próprio site: abra a página, clique no ícone da extensão e, em **Este site é:**,
escolha **STAGE**, **PROD**, **QA** ou **+ Outro nome**. Um clique salva o host inteiro (com porta,
ex.: `localhost:3000`) como aquele ambiente e recarrega a aba. Sem produto, ele é criado com o nome
do site (`stg.loja.com` vira o produto `loja.com`, para STAGE e PROD do mesmo site ficarem juntos).
Se o site já está salvo, o popup mostra "Já salvo como PROD" e outro clique troca o ambiente.
Produto, ambientes múltiplos, regra de correspondência e exibição ficam em **Avançado**. O produto
de demonstração (Toolbar / Sandbox / Sandbox, ambiente STAGE) nunca vem selecionado e o ambiente
de demonstração não aparece na lista. Workspaces criados antes desta mudança mantêm o ambiente de
demonstração com o nome QA quando uma URL do usuário usa esse ambiente ou já existe um STAGE próprio.

O **Criar workspace** (Configurações → Workspace) não pergunta mais onde a barra aparece: herda
a escolha do primeiro acesso (muda em **Barra e aparência**). Endereço de página interna vale para
o site inteiro; limitar a um caminho fica em **Só uma parte do site?**. Em **Todos os sites**, o
aviso para criar cliente e produto não aparece.

## Disponibilidade por plano

Todas as ferramentas desta página são liberadas por plano (não é mais tudo-ou-nada): o item some do
menu **Tools** quando o plano ativo não inclui aquela ferramenta.

| Ferramenta | Smoke Test | Regression Runner | Root Cause Analyst | Release Manager |
|---|---|---|---|---|
| Contador de caracteres | ✓ | ✓ | ✓ | ✓ |
| Multiclick | ✓ | ✓ | ✓ | ✓ |
| Validador de campos | Não | ✓ | ✓ | ✓ |
| Auto preenchimento | Não | ✓ | ✓ | ✓ |
| Macros | Não | Não | ✓ | ✓ |
| Key View | Não | Não | Não | ✓ |
| Capturar Elementos | Não | Não | ✓ | ✓ |

A distribuição é configurável pelo founder em `/admin/` → aba **Feature flags**, sem precisar de
deploy. A tabela acima reflete a configuração padrão de fábrica
(`supabase/migrations/20260717080000_new_qa_tools_feature_flags.sql` e
`supabase/migrations/20260720020000_element_capture_feature_flag.sql`).

## Ferramentas rápidas

- **Contador de caracteres**: mede com/sem espaços, palavras, linhas e bytes UTF-8. Pode começar com o texto selecionado na página.
- **Multiclick**: escolha visualmente um elemento, defina de 2 a 100 cliques e o intervalo.
- **Validador de campos**: selecione um input para ler suas regras e testar vazio, texto, número, caracteres especiais, Unicode e excesso de caracteres. O formulário não é enviado e o valor original volta ao final.
- **Auto preenchimento**: preenche a página ou um formulário escolhido com dados sintéticos. Campos sensíveis são ignorados.

## Key View

Abra **Tools → Key View** para ativar e personalizar o visualizador usado em demonstrações e gravações.

- Atalhos como `Ctrl + V` aparecem em teclas SVG com efeito 3D e desaparecem após 3 segundos.
- Escolha entre tecla preta com texto branco ou tecla branca com texto preto.
- A posição pode ser qualquer ponto de uma grade 3 × 3: esquerda, centro e direita nas faixas superior, central e inferior.
- **Modo Typing** mantém o texto digitado na tela até clicar em **Limpar**. O buffer tem no máximo 2.000 caracteres e existe somente na memória da página.
- **Visualizar mouse** desenha o mouse próximo ao ponteiro e destaca clique esquerdo, direito, meio e scroll para cima/baixo sem bloquear a interação original.
- **Tamanhos independentes** permitem exibir teclas e mouse em Pequeno, Médio ou Grande; instalações existentes continuam em Médio.

As mesmas preferências ficam disponíveis em **Configurações → Barra e aparência → Key View**.

## Macros

1. Abra **Tools → Macros → Gravar macro**.
2. As macros salvas ficam listadas no submenu de Macros para execução rápida.
3. Clique, escreva, selecione opções ou marque checkboxes na página.
4. Clique no indicador vermelho **Macro · parar** na barra.
5. Revise o fluxo no modo **Vibe Code**, dê um nome e salve.
6. Use **Coder** para copiar o teste Playwright equivalente.

Na lista de macros é possível executar, editar, fixar/desafixar no menu, exportar e excluir. **Importar** aceita o JSON gerado pelo próprio Studio; conteúdo executável ou ação desconhecida é descartado.

### Blocos disponíveis

Clique, Escrever, Selecionar, Checkbox, Tecla, Esperar, Scroll, Multiclick e Auto preenchimento. Os blocos podem ser adicionados pela paleta e reordenados por drag and drop.

## Sessão de Teste

Abra **Tools → Sessão de Teste** para agrupar o que acontece entre "comecei a testar isso" e
"terminei" - sem isso, status marcados, evidências e erros HTTP ficam espalhados por ferramentas
separadas, sem um fio condutor. Disponível em todos os planos.

1. **Iniciar sessão de teste** captura o contexto atual (cliente/projeto/produto/ambiente/URL) e
   mostra um indicador com cronômetro na barra enquanto está ativa - nunca fica rodando escondida.
2. Durante a sessão, cada status marcado em Test Suite e cada screenshot/gravação capturada é
   contado automaticamente; erros HTTP (Error Monitor) no período também entram no resumo.
3. **Finalizar sessão** abre um resumo editável: cenário (texto livre), contexto, duração,
   resultado, evidências, contexto técnico, observações e próximos passos. Dá para **Salvar**
   (histórico local), **Copiar** (Markdown) ou **Exportar** (arquivo `.md`).

A sessão é local (`chrome.storage.local`), não faz parte do workspace exportável/importável, e
"Desativar ferramentas ativas" descarta uma sessão em andamento sem abrir o resumo (mesmo
comportamento de cancelar uma gravação de macro/passos em andamento).

## Relatórios

Abra **Tools → Relatórios** para montar um relatório estruturado (bug, aprovação,
limitação, impedimento, reteste, melhoria ou risco) sem reescrever título, passos e contexto do
zero toda vez. Disponível em todos os planos.

- Campos: tipo, título, descrição, pré-condições, passos para reproduzir, resultado esperado,
  resultado atual, severidade, prioridade e tags. Ambiente, navegador, viewport e URL são
  capturados automaticamente do contexto atual.
- **Salvar como template** guarda o formato atual (sem o resultado atual, que é específico do
  incidente) com um nome, pra reaproveitar depois - útil pra times que sempre preenchem o mesmo
  tipo de relatório com a mesma estrutura. **Carregar template** aparece assim que existir pelo
  menos um salvo.
- **Salvar rascunho**, **Copiar** (Markdown) e **Exportar** (arquivo `.md`) funcionam como nas
  outras ferramentas de evidência.
- **Exportar PDF** abre uma composição A4 minimalista com contexto, dispositivo, severidade,
  prioridade, passos e resultados. Use a caixa de impressão do Chrome para salvar o PDF.
- O botão **Criar relatório** no resumo da Sessão de Teste abre Relatórios já preenchido
  com o cenário como título e o tipo mapeado a partir do último status marcado na sessão (Pass →
  Aprovação, Fail → Bug, Blocked → Impedimento, Limitation → Limitação).

Assim como a Sessão de Teste, é local (`chrome.storage.local`) e não faz parte do workspace
exportável/importável.

## Capturar Elementos

Abra **Tools → Capturar elementos** para escanear a página atual e exportar um CSV com todos os
elementos interativos (links, botões, inputs, selects), pensado para acelerar a criação de testes
de automação.

- Cada linha traz: tag, tipo, `name`, `id`, seletor CSS único, XPath, texto/label visível,
  placeholder e um marcador `sensitive` para campos identificados como senha/cartão/token.
- **Nenhum valor digitado é exportado**. Apenas dados estruturais e localizadores são incluídos,
  nunca o conteúdo de um campo.
- **Recapturar** refaz a varredura (útil após a página mudar); **Exportar CSV** baixa o arquivo com a data do dia no nome.

## Privacidade e limites

- Use somente ambientes e dados de teste.
- Senhas, tokens, cartões e códigos de segurança não são gravados nem preenchidos.
- O Key View não captura digitação em campos identificados como senha, cartão, CVV, token ou segredo e nunca persiste o texto exibido.
- O Capturar Elementos nunca exporta o valor digitado em nenhum campo, apenas seletor/XPath/metadados estruturais.
- A extensão não executa código colado. O modo Coder é uma saída Playwright para revisão/cópia.
- Macros retomam na mesma aba após navegação, desde que a nova URL continue pertencendo a um ambiente autorizado.
- Sites com CAPTCHA, iframe de outra origem ou Shadow DOM fechado podem exigir automação Playwright dedicada.
## Monitor de endpoint

O histórico local registra data, hora, método, status e URL das requisições capturadas. Em
**Meus Inspectors**, cada regra mostra a quantidade e os registros mais recentes. Use
**Exportar histórico CSV** para baixar os registros ou **Limpar histórico** para removê-los.
