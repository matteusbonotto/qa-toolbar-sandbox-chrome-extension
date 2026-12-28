// Classic-script FAQ content shared by the FAQ panel in options.js. Only the general questions
// live here - per-tool entries ("Para que serve X?") are generated at render time from
// window.QTS_TUTORIAL_DATA (short + instructions) instead of duplicating that copy a second time.
(() => {
  const FAQ_GENERAL = [
    {
      key: "whatIsIt",
      question: "O que é o QA Toolbar Sandbox?",
      answer: "Uma extensão de navegador que injeta uma barra de contexto e um kit de ferramentas de teste em qualquer site: marque cliente, projeto, produto e ambiente, registre evidências, inspecione requisições de rede e muito mais, tudo sem sair da aba que você está testando.",
    },
    {
      key: "whereIsMyData",
      question: "Onde ficam guardados meus dados (workspace, contas de teste, macros)?",
      answer: "Localmente, no armazenamento do próprio navegador (chrome.storage.local), no seu computador. Nada do seu workspace é enviado para servidores só por existir; a conexão com a nuvem serve apenas para validar seu login e seu plano.",
    },
    {
      key: "trialPeriod",
      question: "Como funciona o período de teste gratuito?",
      answer: "Ao criar sua conta você recebe acesso completo por um período limitado, com os dias restantes visíveis nas configurações. Depois desse período o acesso volta para o nível do seu plano ativo; qualquer recurso fora do seu plano fica com um cadeado, e você pode liberá-lo a qualquer momento fazendo upgrade.",
    },
    {
      key: "lockedFeature",
      question: "Por que uma ferramenta aparece com cadeado?",
      answer: "O cadeado indica que essa ferramenta não está incluída no seu plano atual. Você ainda pode ver como ela funciona pelo tutorial, mas para usá-la de verdade é preciso fazer upgrade para um plano que inclua esse recurso.",
    },
    {
      key: "sensitiveData",
      question: "Senhas, cartões e tokens ficam seguros?",
      answer: "Campos sensíveis (senha, cartão, CVV, token) nunca são exportados em Capturar Elementos, nunca são preenchidos pelo Auto preenchimento, e ficam mascarados na barra quando exibidos a partir de Usuários e contas ou Meios de pagamento.",
    },
    {
      key: "revisitTutorial",
      question: "Posso rever o tutorial depois de já ter concluído?",
      answer: "Sim. O painel Tutorial fica sempre disponível no menu de configurações e seu progresso continua salvo; use o botão \"Reiniciar\" ali se quiser refazer os passos do zero.",
    },
    {
      key: "recordingFormats",
      question: "Qual formato devo escolher para gravar uma evidência?",
      answer: "Use MP4 para uma evidência completa, com duração reconhecida e controles para avançar, pausar e voltar (a captura é só de imagem, sem áudio). Se o Chrome não oferecer MP4 real, a extensão salva como WebM em vez de usar uma extensão de arquivo incorreta. Use GIF para demonstrações visuais curtas: ele não possui áudio e é otimizado em partes de até 15 segundos.",
    },
    {
      key: "toolsMenuSearch",
      question: "Como encontro uma ferramenta rápido no menu Tools?",
      answer: "Ao abrir o Tools, o cursor já fica no campo de busca: digite parte do nome (sem precisar de acento) e pressione Enter para abrir a primeira ferramenta encontrada. No topo ficam as Essenciais, as 8 ferramentas do dia a dia. As demais ficam em Avançado: clique uma vez para abrir, e o navegador lembra sua escolha. A busca procura em todas, inclusive nas avançadas. As setas do teclado andam pelo menu e Esc fecha. Pass e Fail continuam a um clique na barra; a seta ao lado deles abre o menu Resultado, com os outros marcadores e o Status do teste.",
    },
    {
      key: "recordingReload",
      question: "Posso recarregar ou navegar na página enquanto gravo?",
      answer: "Sim. A gravação roda em uma pequena janela própria da extensão, que abre ao iniciar e continua gravando mesmo se a página recarregar, navegar ou trocar de aba. A barra mostra o tempo e os botões de pausar e parar em qualquer aba. Não feche essa janela até parar: fechar descarta a gravação. Se você marcar um status de teste durante a gravação, ele é usado no arquivo ao parar, sem perguntar de novo.",
    },
    {
      key: "gifParts",
      question: "O que acontece quando uma gravação em GIF passa de 15 segundos?",
      answer: "Até 15 segundos, a extensão baixa um único arquivo .gif. Acima disso, ela divide a captura em trechos de até 15 segundos e baixa um ZIP com arquivos nomeados e ordenados como part1, part2, part3 e assim por diante; o último trecho pode ser menor.",
    },
    {
      key: "firstAccess",
      question: "O que acontece no primeiro acesso depois de instalar a extensão?",
      answer: "A instalação abre a página de demonstração. São 3 passos: 1) entrar na sua conta; 2) escolher um perfil de uso e onde a barra aparece (só nos sites que você salvar ou em todos); 3) um tour rápido de 3 balões: Pass e Fail, print e menu Ferramentas. O tutorial completo, com todas as ferramentas, fica no painel Tutorial para fazer quando quiser.",
    },
    {
      key: "contextMenu",
      question: "Existe algum atalho fora da barra?",
      answer: "Sim. Clique com o botão direito em qualquer página autorizada e abra \"QA Sandbox\" no menu de contexto: dá pra contar caracteres da seleção, revelar test-id/seletor/XPath do elemento clicado, preencher com dado fake e conferir limites do campo, sem precisar abrir a barra.",
    },
    {
      key: "fieldValidatorHistory",
      question: "Como saber se um campo passou ou quebrou no Validador de campos?",
      answer: "O resumo compara cada caso com as regras HTML declaradas no campo. Required, tipo, pattern e limites aparecem com o resultado esperado ou a indicação de revisão. Se não houver regra, o registro fica como diagnóstico. O histórico é local, não guarda valores digitados e pode ser limpo a qualquer momento.",
    },
    {
      key: "quickSiteSetup",
      question: "Como faço a barra reconhecer o meu site?",
      answer: "Abra o site, clique no ícone da extensão e escolha o nome do ambiente: STAGE, PROD, QA ou outro nome. Um clique salva o site inteiro (com a porta, se houver, como localhost:3000) e a página recarrega com a barra. Se não houver produto, ele é criado com o nome do site. Para mudar, abra o ícone de novo e escolha outro nome. Produto, regra de correspondência e exibição ficam em Avançado.",
    },
    {
      key: "guidedSetup",
      question: "Como funciona o Criar workspace (configuração guiada)?",
      answer: "O jeito mais rápido é pelo ícone da extensão (veja a pergunta acima). Para cadastrar vários ambientes de uma vez, abra Workspace e clique em Criar workspace: a empresa que você testa (ex.: Bankeiro), o produto dessa empresa (ex.: Uzzipay) e cada ambiente com nome, cor e endereço (ex.: STG azul em https://stg.uzzipay.com.br). Um endereço de página interna vale para o site inteiro; para limitar a um caminho, abra Só uma parte do site?. A escolha de onde a barra aparece vem do primeiro acesso e muda em Barra e aparência. Contas, pagamentos, dispositivos e Inspectors ficam como próximos passos opcionais.",
    },
    {
      key: "workspaceOrder",
      question: "Qual é a ordem correta para configurar o Workspace?",
      answer: "Abra Workspace no menu esquerdo. Em Clientes e produtos, cada cliente contém seus projetos e cada projeto contém seus produtos. Use os filtros para mudar o ponto de vista e arraste Projeto ou Produto para trocar seu pai. Em Ambientes e URLs, expanda um ambiente para cadastrar ou mover URLs no próprio contexto. Contas, pagamentos e dispositivos também podem ser agrupados pelas relações relevantes.",
    },
    {
      key: "toolbarAppearance",
      question: "Como configuro a aparência e as ferramentas da barra?",
      answer: "Abra Barra e aparência, escolha Sol ou Lua e uma família visual, incluindo Roxo, Laranja, Amarelo e Lego multicolorido. Ajuste breadcrumb, modo compacto, ferramentas, atalhos e ordem numa única lista. Confira a prévia e clique em Salvar.",
    },
    {
      key: "configureInspectors",
      question: "Como configuro Inspectors, APIs e recursos do projeto?",
      answer: "No menu esquerdo, abra Workspace e escolha Inspectors no submenu. Crie regras de identificação de respostas de rede, APIs de consulta e recursos úteis. Os controles de janela ficam fixos no topo do sidebar; ações como Ativar, Salvar e Limpar ficam no rodapé.",
  },
  {
    key: "sidebarControls",
    question: "Onde ficam os controles e ações dos sidebars?",
    answer: "Mover, fixar, recolher, destacar e fechar ficam no cabeçalho fixo. Ações da ferramenta ficam no rodapé fixo. Uma ação ocupa toda a linha, duas dividem a linha em duas colunas e três aparecem em três linhas.",
  },
  {
    key: "deviceCatalog",
    question: "Como organizo dispositivos, sistemas e navegadores?",
    answer: "Em Workspace, abra Dispositivos. Os catálogos já incluem logotipos bitmap para sistemas e navegadores conhecidos. Um dispositivo pode selecionar vários sistemas operacionais e vários navegadores.",
  },
    {
      key: "backupWorkspace",
      question: "Como faço backup ou transfiro meu Workspace?",
      answer: "Abra Importar / Exportar e use Exportação segura para baixar o JSON com checksum e sem segredos. Para restaurar ou transferir, use Importar JSON; os vínculos e URLs são validados antes de substituir o Workspace atual. Baixar template mostra a estrutura aceita.",
    },
    {
      key: "entityImage",
      question: "Pra que serve a imagem do cliente, projeto ou produto - e dá pra trocar?",
      answer: "A imagem (ou as iniciais, quando não há imagem) aparece no breadcrumb da barra e ajuda a reconhecer de relance em qual contexto você está testando, sem precisar ler o nome todo - útil quando você alterna entre vários clientes ou produtos parecidos no mesmo dia. Ela é só visual, não afeta nenhum dado do workspace. Para trocar, abra o cliente, projeto ou produto em Workspace e use o editor de imagem: upload de arquivo ou URL, com zoom, posição e recorte quadrado antes de aplicar. Também dá pra ocultar o nome e deixar só a imagem (ou as iniciais) no modo compacto de cada entidade, em Barra e aparência.",
    },
    {
      key: "support",
      question: "Encontrei um problema ou tenho uma sugestão, para onde envio?",
      answer: "Escreva para suporte@squidev.com.br com o máximo de contexto possível: screenshot, passos e o que você esperava que acontecesse.",
    },
  ];

  window.QTS_FAQ_DATA = Object.freeze({ general: Object.freeze(FAQ_GENERAL.map((item) => Object.freeze(item))) });
})();
