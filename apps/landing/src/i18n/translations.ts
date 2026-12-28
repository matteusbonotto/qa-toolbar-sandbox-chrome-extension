export type Locale = "pt-BR" | "es" | "en";

export const LOCALES: { id: Locale; label: string }[] = [
  { id: "pt-BR", label: "PT" },
  { id: "es", label: "ES" },
  { id: "en", label: "EN" },
];

export const DEFAULT_LOCALE: Locale = "pt-BR";

interface PlanTranslation {
  name: string;
  tagline: string;
  features: string[];
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    pageNavigation: string;
    languageSelector: string;
    languageOption: (language: string) => string;
    openMenu: string;
    closeMenu: string;
    skipToContent: string;
    onThisPage: string;
    themeNames: Record<"system" | "light" | "dark", string>;
    themeToggle: (current: string, next: string) => string;
  };
  nav: {
    home: string;
    about: string;
    semiauto: string;
    features: string;
    pricing: string;
    support: string;
    install: string;
    installGuest: string;
    myAccount: string;
    navSignOut: string;
  };
  hero: {
    title: string;
    lead: string;
    ctaPricing: string;
    ctaPermissions: string;
  };
  how: {
    title: string;
    lead: string;
    steps: { title: string; body: string }[];
    mock: { url: string; heading: string; name: string; email: string; zip: string; pay: string; tools: string; reportTitle: string; passItem: string; failItem: string; shotName: string; videoName: string; ready: string };
  };
  marquee: string[];
  simulator: {
    hint: string;
    illustrationBadge: string;
    client: string;
    project: string;
    product: string;
    environment: string;
  };
  mockToolbar: {
    testStatus: string;
    testStatusTitle: string;
    pass: string;
    fail: string;
    note: string;
    shape: string;
    clearAll: string;
    screenshot: string;
    recordStart: string;
    recordStop: string;
    tools: string;
    clickSpy: string;
    freezeClock: string;
    forceHttp: string;
    inspectors: string;
    jsonStudio: string;
    breakpointViewer: string;
    simulateRequest: string;
    newNote: string;
    frozenSuffix: string;
    minimize: string;
    restore: string;
    remove: string;
    edit: string;
    save: string;
    notePlaceholder: string;
    statusPass: string;
    statusFail: string;
    statusBlocked: string;
    statusLimitation: string;
  };
  toast: {
    screenshotCaptured: string;
    recorded: (elapsed: string) => string;
    clickSpyOn: string;
    clickSpyOff: string;
    freezeOn: string;
    freezeOff: string;
    forceHttp: string;
    requestCaptured: string;
    statusRecorded: (label: string) => string;
    inspectorsCount: (count: number) => string;
    inspectorsEmpty: string;
    jsonStudio: string;
    breakpointViewer: string;
  };
  about: {
    title: string;
    lead: string;
    beforeLabel: string;
    afterLabel: string;
    before: string[];
    after: string[];
  };
  semiauto: {
    title: string;
    body: string;
    wordmark: string;
  };
  features: {
    title: (count: number) => string;
    lead: string;
    roleLabel: string;
    roles: Record<"all" | "qa" | "dev" | "automation" | "demo", string>;
    searchLabel: string;
    searchPlaceholder: string;
    results: (count: number) => string;
    empty: (query: string) => string;
    clearFilters: string;
    showAll: (count: number) => string;
    showLess: string;
    groups: Record<string, { title: string; description: string }>;
    items: Record<string, { title: string; short: string; details: string }>;
  };
  tutorials: {
    title: string;
    lead: string;
    chaptersLabel: string;
    mediaNote: string;
    durationLabel: (time: string) => string;
  };
  pricing: {
    title: string;
    lead: string;
    voucherPlaceholder: string;
    voucherApply: string;
    voucherErrorEmpty: string;
    voucherErrorInvalid: string;
    voucherAlreadyRedeemed: string;
    voucherPlanMismatch: string;
    voucherCurrencyMismatch: string;
    currencyNotAvailable: string;
    currencyLabel: string;
    currencyNames: { brl: string; usd: string; eur: string };
    voucherPreviewBadge: string;
    voucherPreviewLifetime: string;
    voucherPreviewDays: string;
    voucherPreviewDiscount: string;
    recommendedBadge: string;
    perMonth: string;
    perYear: string;
    billingMonthly: string;
    billingYearly: string;
    billingYearlySavings: string;
    free: string;
    freeNote: string;
    ctaFree: string;
    ctaPaid: string;
    ctaLifetime: string;
    ctaDaysVoucher: string;
    ctaDiscount: string;
    checkoutPending: string;
    accountTitle: string;
    accountLead: string;
    emailLabel: string;
    passwordLabel: string;
    emailRequired: string;
    emailInvalid: string;
    passwordTooShort: string;
    signIn: string;
    signUp: string;
    signOut: string;
    signedInAs: string;
    acceptTerms: string;
    privacyLink: string;
    authRequired: string;
    confirmationSent: string;
    emailLink: string;
    emailLinkSent: string;
    invalidCredentials: string;
    signupFailed: string;
    termsRequired: string;
    closeModal: string;
    configUnavailable: string;
    rateLimited: string;
    pricingUnavailable: string;
    retryPricing: string;
    loadingPrices: string;
    accessActive: string;
    accessPermanent: string;
    accessExpires: string;
    installExtension: string;
    installFabLabel: string;
    downloadExtensionZip: string;
    downloadExtensionHint: string;
    packageVersionLine: string;
    storeLiveVersionLine: string;
    storeReviewPendingNotice: string;
    storeStatusLoading: string;
    storeStatusUnavailable: string;
    storeOutdatedToastTitle: string;
    paymentProcessing: string;
    paymentCanceled: string;
    checkoutFailed: string;
    working: string;
    forgotPassword: string;
    forgotPasswordEmailRequired: string;
    forgotPasswordSent: string;
    forgotPasswordFailed: string;
    alreadySubscribed: string;
    currentPlanBadge: string;
    currentPlanCta: string;
    unavailableWhileSubscribed: string;
    nextRenewalOn: string;
    cancelAccessCta: string;
    cancelConfirmTitle: string;
    cancelConfirmBodySubscription: string;
    cancelConfirmBodyImmediate: string;
    cancelConfirmYes: string;
    cancelConfirmBack: string;
    cancelScheduled: string;
    cancelImmediate: string;
    cancelRefunded: string;
    cancelUnavailable: string;
    voucherChecking: string;
    voucherNextStepGuest: string;
    voucherNextStepSignedIn: string;
    voucherDomainOnly: string;
    voucherDomainMismatch: string;
    voucherDomainNotAllowed: string;
    voucherDomainNotAllowedGeneric: string;
    voucherDomainSignupHint: string;
    voucherCheckFailed: string;
    voucherClear: string;
    authRequiredWithVoucher: string;
    confirmationSentWithVoucher: string;
    confirmationSentWithPlan: string;
    emailLinkSentWithVoucher: string;
    emailLinkSentWithPlan: string;
    resumeWorking: string;
    resumeWorkingNoVoucher: string;
    resumeFailed: string;
    resumeExpired: string;
    resumeOtherAccount: string;
    accountConfirmedNoIntent: string;
    authLinkError: string;
    accessReadyTitle: string;
    voucherRedeemedTitle: string;
    accessReadyPlan: string;
    accessReadyNextStep: string;
    installFromStore: string;
    redirectingToCheckout: string;
    accessLoadFailedAfterGrant: string;
    accountLinkedNoIntent: string;
    awaitingEmailReminder: string;
    awaitingEmailReminderPlan: string;
    checkEmailTitle: string;
    reloadPage: string;
    switchAccount: string;
    voucherDomainSignupMismatch: string;
    voucherNextStepAnyPlan: string;
    voucherPreviewDiscountAnyPlan: string;
    plans: Record<"smoke-test" | "regression-runner" | "root-cause-analyst" | "release-manager", PlanTranslation>;
  };
  support: {
    title: string;
    body: string;
    cta: string;
    customTitle: string;
    customBody: string;
    customCta: string;
  };
  footer: {
    colProduct: string;
    colTrust: string;
    navAbout: string;
    navPricing: string;
    navSupport: string;
    navPrivacy: string;
    navIp: string;
    navTerms: string;
    navTrust: string;
    allRightsReserved: string;
    creditPrefix: string;
    hq: string;
    supportLabel: string;
    contactLabel: string;
    tagline: string;
    ctaTitle: string;
    ctaBody: string;
    colContact: string;
  };
  legal: {
    eyebrow: string;
    title: string;
    lead: string;
    ownershipTitle: string;
    ownershipBody: string;
    usageTitle: string;
    usageBody: string;
    registrationTitle: string;
    thirdPartyTitle: string;
    thirdPartyIntro: string;
    thirdPartyItems: { name: string; purpose: string; license: string }[];
    thirdPartyBody: string;
    contactTitle: string;
    contactBody: string;
    languageNote: string;
    statusLoading: string;
    statusUnavailable: string;
    status: Record<"preparation" | "payment_pending" | "protocolled" | "registered", { title: string; body: string; disclaimer?: string }>;
  };
  terms: {
    eyebrow: string;
    title: string;
    lead: string;
    effectiveDate: string;
    sections: { title: string; body: string }[];
    checkoutNote: string;
  };
  privacy: {
    back: string;
    eyebrow: string;
    title: string;
    lead: string;
    effectiveDate: string;
    permissionsTitle: string;
    permissions: { name: string; reason: string }[];
    dataCategoriesTitle: string;
    dataCategoriesBody: string;
    collectionTitle: string;
    collectionBody: string;
    processingTitle: string;
    processingBody: string;
    storageTitle: string;
    storageBody: string;
    sharingTitle: string;
    sharingBody: string;
    retentionTitle: string;
    retentionBody: string;
    rightsTitle: string;
    rightsBody: string;
    securityTitle: string;
    securityBody: string;
    limitedUseTitle: string;
    limitedUseBody: string;
    contactTitle: string;
    contactBody: string;
  };
  trust: {
    back: string;
    title: string;
    lead: string;
    factsTitle: string;
    facts: { title: string; body: string }[];
    architectureEyebrow: string;
    architectureTitle: string;
    architectureLead: string;
    architectureFootnote: string;
    permissionsAnchorTitle: string;
    simpleExplanationBody: string;
    securityAnchorTitle: string;
    securityPoints: string[];
    fullPolicyLinkLabel: string;
  };
  resetPassword: {
    eyebrow: string;
    title: string;
    lead: string;
    newPasswordLabel: string;
    confirmPasswordLabel: string;
    submit: string;
    working: string;
    success: string;
    successCta: string;
    mismatch: string;
    tooShort: string;
    invalidLink: string;
    genericError: string;
    backLink: string;
  };
  notFound: {
    title: string;
    body: string;
    back: string;
  };
}

const pt: Dictionary = {
  meta: {
    title: "QA Toolbar Sandbox | Testes manuais com sabor automático",
    description: "Extensão do Chrome para testar sites: marque o que funcionou e o que quebrou, tire print, grave a tela e gere um relatório sem sair da página.",
    pageNavigation: "Navegação da página",
    languageSelector: "Idioma",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    languageOption: (language) => `Alterar idioma para ${language}`,
    skipToContent: "Pular para o conteúdo",
    onThisPage: "Nesta página",
    themeNames: { system: "tema do sistema", light: "tema claro", dark: "tema escuro" },
    themeToggle: (current, next) => `Tema atual: ${current}. Mudar para ${next}`,
  },
  nav: {
    home: "Início",
    about: "Sobre",
    semiauto: "Sabooor automático",
    features: "Ferramentas",
    pricing: "Planos",
    support: "Suporte",
    install: "Entrar",
    installGuest: "Criar conta e instalar",
    myAccount: "Minha conta",
    navSignOut: "Sair",
  },
  hero: {
    title: "Teste qualquer site e mostre o que quebrou",
    lead: "Uma extensão do Chrome que põe uma barra sobre o site que você está testando. Marque o que funcionou e o que deu errado, tire print, grave a tela e mande ao time um relatório pronto.",
    ctaPricing: "Ver planos",
    ctaPermissions: "O que a extensão acessa",
  },
  how: {
    title: "Como funciona",
    lead: "Você usa o site como sempre. A extensão anota o que você viu e transforma isso num relatório.",
    steps: [
      { title: "Instale e abra o site", body: "Depois de instalar a extensão, abra o site que você quer testar. A barra azul aparece no topo da página." },
      { title: "Marque o que funciona e o que quebra", body: "Clique no visto da barra e depois no campo que funcionou: aparece um marcador verde. Clique no X e depois no botão com problema: o marcador fica vermelho." },
      { title: "Guarde a prova", body: "Tire um print da página com os marcadores ou grave a tela. O tempo da gravação aparece na própria barra." },
      { title: "Gere o relatório", body: "A extensão junta os resultados e as provas num relatório pronto para mandar a quem vai corrigir." },
    ],
    mock: { url: "loja-exemplo.com/checkout", heading: "Finalizar compra", name: "Nome", email: "E-mail", zip: "CEP", pay: "Pagar", tools: "Ferramentas", reportTitle: "Relatório do teste", passItem: "Campo Nome aceita o texto", failItem: "Botão Pagar não responde", shotName: "evidencia_pagina.png", videoName: "Vídeo 00:12", ready: "Pronto para enviar" },
  },
  marquee: ["pass", "fail", "blocked", "print", "vídeo", "relatório"],
  simulator: {
    hint: "Simule a troca de contexto e use as ferramentas de teste: tudo funciona de verdade aqui dentro.",
    illustrationBadge: "Ilustração interativa: não é a extensão real instalada",
    client: "Cliente",
    project: "Projeto",
    product: "Produto",
    environment: "Ambiente",
  },
  mockToolbar: {
    testStatus: "Test Status",
    testStatusTitle: "Registrar status do teste",
    pass: "Marcador Pass",
    fail: "Marcador Fail",
    note: "Texto",
    shape: "Formas",
    clearAll: "Limpar",
    screenshot: "Capturar screenshot",
    recordStart: "Iniciar gravação de evidência",
    recordStop: "Parar gravação",
    tools: "Ferramentas",
    clickSpy: "Click Spy",
    freezeClock: "Freeze Clock",
    forceHttp: "Force HTTP",
    inspectors: "Inspectors",
    jsonStudio: "JSON Studio",
    breakpointViewer: "Breakpoint Viewer",
    simulateRequest: "Simular requisição",
    newNote: "Nova nota",
    frozenSuffix: "(congelado)",
    minimize: "Minimizar",
    restore: "Mostrar barra",
    remove: "Remover",
    edit: "Editar",
    save: "Salvar",
    notePlaceholder: "Escreva aqui...",
    statusPass: "Pass",
    statusFail: "Fail",
    statusBlocked: "Blocked",
    statusLimitation: "Limitation",
  },
  toast: {
    screenshotCaptured: "Screenshot capturada.",
    recorded: (elapsed) => `Evidência gravada (${elapsed}).`,
    clickSpyOn: "Click Spy ativo: passe o mouse pelos elementos da página.",
    clickSpyOff: "Click Spy desativado.",
    freezeOn: "Relógio congelado no horário atual.",
    freezeOff: "Relógio retomado.",
    forceHttp: "Force HTTP simulado: a próxima requisição retornará 500.",
    requestCaptured: "Requisição JSON capturada pelos Inspectors.",
    statusRecorded: (label) => `Status registrado: ${label}`,
    inspectorsCount: (count) => `${count} requisição(ões) capturada(s) até agora.`,
    inspectorsEmpty: 'Nenhuma requisição capturada ainda. Clique em "Simular requisição".',
    jsonStudio: "JSON Studio: disponível na extensão completa.",
    breakpointViewer: "Breakpoint Viewer em tela cheia: disponível na extensão completa.",
  },
  about: {
    title: "Antes, o teste morava em seis abas",
    lead: "A extensão roda na própria página. O contexto do teste fica no topo e a evidência sai pronta para o card.",
    beforeLabel: "Sem a barra",
    afterLabel: "Com a barra",
    before: [
      "Uma planilha aberta só para lembrar o ambiente",
      "Print colado e marcado em outro programa",
      "A aba Network inteira para achar uma resposta",
      "A senha de teste perdida numa nota compartilhada",
    ],
    after: [
      "Cliente, projeto e ambiente fixos no topo da página",
      "Screenshot com marcador Pass ou Fail no ponto exato",
      "Só as requisições que você filtrou para aquele ambiente",
      "Contas sandbox mascaradas e ligadas ao ambiente ativo",
    ],
  },
  semiauto: {
    title: "Testes manuais com sabooor automático",
    body: "A gente não tira você do teste. Tira o repetitivo: contexto, evidência, captura de rede e relógio. O olhar crítico continua seu.",
    wordmark: "sabooor",
  },
  features: {
    title: (count) => `${count} ferramentas no mesmo menu`,
    lead: "Filtre pelo seu papel no time ou procure pelo nome. Abra uma ferramenta para ver como ela funciona.",
    roleLabel: "Filtrar por papel",
    roles: { all: "Todas", qa: "QA manual", dev: "Dev", automation: "Automação", demo: "Demonstração" },
    searchLabel: "Procurar ferramenta",
    searchPlaceholder: "Ex.: JSON, senha, celular",
    results: (count) => (count === 1 ? "1 ferramenta" : `${count} ferramentas`),
    empty: (query) => `Nenhuma ferramenta encontrada para "${query}".`,
    clearFilters: "Limpar filtros",
    showAll: (count) => `Mostrar todas (${count})`,
    showLess: "Mostrar menos",
    groups: {
      evidence: {
        title: "Evidências e resultado do teste",
        description: "Registre o que aconteceu sem sair da página nem abrir outra ferramenta.",
      },
      inspection: {
        title: "Depuração e inspeção técnica",
        description: "Enxergue rede, JSON e comportamento responsivo sem abrir o DevTools.",
      },
      productivityKit: {
        title: "Kit de produtividade QA",
        description: "Tarefas repetitivas de teste de formulário, resolvidas em segundos.",
      },
      macroStudio: {
        title: "Automação declarativa",
        description: "Grave uma vez, reproduza sempre, sem escrever uma linha de código.",
      },
      stepsRecorder: {
        title: "Documentação de testes",
        description: "Registre passos numerados ou Gherkin e exporte resultados esperados em CSV.",
      },
      keyView: {
        title: "Key View",
        description: "Mostre na tela o que você está digitando e clicando, em tempo real.",
      },
      elementCapture: {
        title: "Capturar Elementos",
        description: "Exporte um CSV com seletor CSS e XPath de cada elemento da página, para o time de automação.",
      },
      sandboxData: {
        title: "Contas e dados sandbox",
        description: "Credenciais e cartões de teste ao alcance, nunca expostos por engano.",
      },
    },
    items: {
      testStatus: {
        title: "Test Status",
        short: "Marca Pass, Fail, Blocked ou Limitation em um clique.",
        details: "Um menu com quatro status (Pass, Fail, Blocked e Limitation) registra o resultado do caso de teste direto na página, com a URL e o horário, sem precisar copiar isso à mão para uma planilha ou ferramenta externa enquanto o contexto ainda está fresco na tela.",
      },
      passFail: {
        title: "Marcadores Pass/Fail",
        short: "Aponte exatamente onde um elemento passou ou falhou.",
        details: "Clique em qualquer ponto da página para deixar um marcador visual de aprovação ou falha ali mesmo, ótimo para apontar precisamente qual botão, campo ou seção falhou antes de tirar o screenshot de evidência, sem precisar desenhar isso depois numa ferramenta de imagem.",
      },
      notesShapes: {
        title: "Texto e formas",
        short: "Anotações de texto e destaques desenhados sobre a página.",
        details: "Notas de texto arrastáveis e formas de destaque ficam sobrepostas à página real, permitindo documentar um bug com contexto visual completo, sem precisar de outra aba pra escrever a descrição do problema. Formas ganham efeito de borrão além de cor, em retângulo, quadrado ou círculo.",
      },
      line: {
        title: "Linha com seta",
        short: "Desenhe uma linha apontando exatamente para o que importa.",
        details: "Escolha Linha no menu Forma e arraste de um ponto a outro. Depois, redimensione pela extremidade e escolha entre seta, triângulo, bolinha preenchida, vazada ou nenhuma ponta, ideal para relacionar dois elementos na mesma evidência.",
      },
      blurElements: {
        title: "Borrar elementos",
        short: "Oculte dado sensível na tela sem esconder o layout ao redor.",
        details: "Borre qualquer elemento pela ferramenta ou pelo menu de contexto antes de capturar ou gravar. O histórico mostra o que está protegido e permite remover cada borrão individualmente, mantendo o restante da tela e o contexto do teste visíveis.",
      },
      holofote: {
        title: "Modo Holofote",
        short: "Escureça a tela ao redor do cursor para guiar a atenção.",
        details: "Segure a tecla Ctrl por 2 segundos em qualquer momento para acender um holofote que acompanha o mouse, com tamanho, escurecimento e borrão configuráveis. Útil em apresentações e vídeos de demonstração.",
      },
      screenshot: {
        title: "Screenshot",
        short: "Captura instantânea da tela com um clique.",
        details: "Gera a evidência de screenshot no momento exato do teste, já com os marcadores e anotações visíveis, pronta para anexar no chamado ou no card do board.",
      },
      recording: {
        title: "Gravação de evidências",
        short: "Grava a tela em vídeo enquanto você testa.",
        details: "Escolha MP4 navegável, com áudio e controles de duração, ou GIF sem áudio otimizado: até 15 segundos ele baixa direto; acima disso, a extensão gera um ZIP com partes de 15 segundos nomeadas e ordenadas. Se o Chrome não oferecer MP4 real, o arquivo é salvo corretamente como WebM.",
      },
      inspectors: {
        title: "Monitor de endpoint",
        short: "Lista ao vivo das respostas de API relevantes para o seu teste.",
        details: "Captura chamadas de rede que batem com padrões de URL que você configura por ambiente, só o que importa para o seu teste aparece, filtrável por método, status e origem, sem o ruído de uma aba de Network genérica do navegador.",
      },
      jsonStudio: {
        title: "JSON Studio",
        short: "Formata, comprime e copia payloads JSON.",
        details: "Abre qualquer resposta capturada já formatada e legível, com atalho para compactar ou copiar, sem precisar colar o JSON cru em um site externo de formatação toda vez que precisar ler uma resposta de API.",
      },
      forceHttp: {
        title: "Simular HTTP",
        short: "Simula respostas de erro (400, 404, 500...) sob demanda.",
        details: "Força a próxima resposta de rede a simular um status de erro específico, pra testar como a tela se comporta em cenários de falha sem precisar derrubar o backend ou esperar um erro acontecer de verdade.",
      },
      errorMonitor: {
        title: "Monitor de erros",
        short: "Registra automaticamente os erros HTTP que acontecerem na página.",
        details: "Mostra em tempo real, com contador na barra, toda resposta de rede com status de erro que a página realmente disparar, sem precisar configurar nada, filtrável por status e origem, pra você notar uma falha silenciosa antes que ela vire bug reportado por outra pessoa.",
      },
      freezeClock: {
        title: "Parar tempo",
        short: "Congela a data/hora do navegador no momento que você escolher.",
        details: "Trava o relógio da página num instante específico para testar regras dependentes de data (promoções, expiração, fuso horário) de forma determinística, sem precisar mudar a data do sistema operacional inteiro.",
      },
      clickSpy: {
        title: "Clique espião",
        short: "Destaca visualmente cada elemento clicável ao passar o mouse.",
        details: "Contorna em tempo real qualquer elemento clicável sob o cursor, útil para mapear rapidamente a área clicável real de um componente antes de escrever um passo de teste ou reportar uma área de clique errada.",
      },
      breakpointViewer: {
        title: "Simulador de dispositivos",
        short: "Veja a mesma página em vários tamanhos de tela ao mesmo tempo.",
        details: "Renderiza a página lado a lado em molduras de laptop e celular sincronizadas, pra pegar problema de layout responsivo sem precisar redimensionar a janela do navegador nem alternar entre dispositivos no DevTools.",
      },
      pixelPerfect: {
        title: "Régua",
        short: "Linhas guia e uma régua inteligente para conferir alinhamentos pixel a pixel.",
        details: "Ative para ver linhas guia (cruz, horizontal ou vertical, cor e espessura configuráveis) acompanhando o mouse, e clique em qualquer ponto pra fixar uma régua inteligente que mede a distância exata até o cursor, ajustável com precisão de 1px pelo scroll. Inspirado no Screen Ruler do PowerToys.",
      },
      languageValidator: {
        title: "Validador de textos/i18n",
        short: "Compara os textos visíveis da página com um arquivo JSON de idioma.",
        details: "Importe um JSON de idioma e veja lado a lado quais textos da tela estão iguais, ausentes ou divergentes do arquivo oficial. Revalide depois de navegar numa SPA sem reenviar o arquivo, útil pra pegar texto esquecido em português numa tela que deveria estar em espanhol ou inglês.",
      },
      characterCounter: {
        title: "Contador de caracteres",
        short: "Conta caracteres, palavras, linhas e bytes UTF-8.",
        details: "Mede o texto selecionado na página (ou qualquer texto colado) com e sem espaços, direto na barra, sem abrir uma calculadora de caracteres em outra aba pra validar limite de campo.",
      },
      multiClick: {
        title: "Multiclick",
        short: "Clica no mesmo elemento várias vezes, no intervalo que você definir.",
        details: "Selecione visualmente um elemento, escolha de 2 a 100 cliques e o intervalo entre eles, útil pra testar debounce, double-submit e comportamento sob cliques repetidos sem ficar clicando manualmente.",
      },
      inputLab: {
        title: "Validador de campos",
        short: "Testa um campo com texto, número, Unicode e excesso de caracteres.",
        details: "Roda um kit de validação (vazio, texto, número, caracteres especiais, Unicode, limite excedido) num input selecionado, sem enviar o formulário, e restaura o valor original ao final, cobre casos de borda que normalmente exigiriam digitar cada um manualmente.",
      },
      fakerFill: {
        title: "Auto preenchimento",
        short: "Preenche a página ou um formulário com dados sintéticos realistas.",
        details: "Preenche automaticamente nome, e-mail, endereço e outros campos comuns com dados fictícios plausíveis, pulando sempre senha, cartão, CVV, token e segredo, acelera o preenchimento repetitivo sem tocar em dado sensível.",
      },
      qrCode: {
        title: "QR Code",
        short: "Gera e baixa um QR offline para a URL atual ou uma URL salva.",
        details: "Gere o QR Code da aba atual ou de uma URL do workspace e baixe o PNG na hora, útil pra abrir rapidamente o mesmo ambiente no celular sem digitar o endereço à mão. Query e hash são removidos por segurança, salvo confirmação explícita.",
      },
      clearSiteData: {
        title: "Limpar cache e cookies do site",
        short: "Limpa cache, cookies e storage só do site testado, sem mexer na extensão.",
        details: "Um clique limpa cache, cookies, localStorage e afins apenas da origem da aba atual e recarrega a página, útil pra testar fluxo de primeiro acesso ou expiração de sessão sem abrir uma aba anônima. Suas contas, macros e configurações salvas na extensão não são afetadas.",
      },
      macroStudio: {
        title: "Macros",
        short: "Grava uma sequência de ações e reproduz depois, quando quiser.",
        details: "Grava clique, digitação, seleção, checkbox e tecla enquanto você navega normalmente; revise o fluxo no modo Vibe Code (arrastar e soltar), salve, fixe no menu para reexecutar em um clique, e use o Coder para copiar a mesma sequência como um teste Playwright real, sem escrever nenhuma linha de código para gravar e reproduzir.",
      },
      stepsRecorder: {
        title: "Gravador de Passos",
        short: "Documenta o caminho do teste em passos numerados ou Gherkin.",
        details: "Registra tela atual, cliques, clique direito, preenchimento, seleção e envio; permite editar ou criar etapas manualmente, adicionar o resultado esperado e exportar um CSV seguro. Funciona sozinho ou junto com MP4/GIF, a partir do Smoke Test.",
      },
      keyView: {
        title: "Key View",
        short: "Mostra na tela os atalhos de teclado e cliques do mouse em tempo real.",
        details: "Exibe combinações de teclado (ex.: Ctrl+V) como teclas com efeito 3D que desaparecem sozinhas, um modo Typing que acumula o que foi digitado até você limpar, e um indicador visual de clique esquerdo/direito/meio e scroll, ideal para gravações e demonstrações onde a plateia precisa ver exatamente o que você está fazendo.",
      },
      elementCapture: {
        title: "Capturar Elementos",
        short: "Exporta um CSV com todos os elementos interativos da página, prontos para automação.",
        details: "Escaneia a página atual e gera um CSV com tag, tipo, name, id, seletor CSS único, XPath, texto/label visível e placeholder de cada elemento interativo (links, botões, inputs, selects), pronto para acelerar a criação de testes de automação. Nenhum valor digitado é exportado; campos sensíveis (senha, cartão, token) são marcados, nunca capturados.",
      },
      testAccounts: {
        title: "Usuários e contas",
        short: "Credenciais sandbox por ambiente, sempre mascaradas.",
        details: "Guarda usuário e senha de teste vinculados ao ambiente ativo, mascarados na barra e nunca incluídos na exportação, acaba com a busca por credencial de teste perdida numa nota ou planilha compartilhada.",
      },
      paymentMethods: {
        title: "Meios de pagamento",
        short: "Cartões de teste sandbox, filtrados pelo ambiente atual.",
        details: "Mantém números de cartão de teste organizados por ambiente e mascarados na barra, prontos pra copiar na hora de testar um checkout sem precisar procurar a documentação do gateway de pagamento toda vez.",
      },
      resources: {
        title: "Recursos e links",
        short: "Atalhos para documentação e ferramentas do projeto, direto no menu.",
        details: "Guarda links úteis (documentação, board, ambiente de staging) associados ao ambiente ativo, com URL validada antes de abrir, menos abas fixadas manualmente no navegador para lembrar onde estava cada coisa.",
      },
    },
  },
  tutorials: {
    title: "Veja funcionando antes de instalar",
    lead: "Gravações reais da extensão, sem montagem. Escolha uma ferramenta na lista.",
    chaptersLabel: "Escolha o vídeo",
    mediaNote: "Gravações sem áudio. O texto abaixo do vídeo descreve o que acontece na tela.",
    durationLabel: (time) => `duração ${time}`,
  },
  pricing: {
    title: "Comece grátis, assine quando fizer sentido",
    lead: "Você só cria conta quando decidir continuar. Cancele quando quiser.",
    voucherPlaceholder: "Código do voucher",
    voucherApply: "Aplicar",
    voucherErrorEmpty: "Digite um código de voucher.",
    voucherErrorInvalid: "Voucher inválido, expirado ou esgotado. Confira o código.",
    voucherAlreadyRedeemed: "Este voucher já foi resgatado nesta conta.",
    voucherPlanMismatch: "Esse voucher é para outro plano. Escolha o plano indicado abaixo.",
    voucherCurrencyMismatch: "Esse voucher de valor fixo vale só para pagamento em reais. Troque a moeda para R$ ou use outro voucher.",
    currencyNotAvailable: "Esse plano não pode ser pago nessa moeda agora. Escolha outra moeda.",
    currencyLabel: "Moeda",
    currencyNames: { brl: "Real brasileiro", usd: "Dólar americano", eur: "Euro" },
    voucherPreviewBadge: "Voucher válido",
    voucherPreviewLifetime: "Acesso vitalício ao plano {plan}.",
    voucherPreviewDays: "{days} dias grátis no plano {plan}.",
    voucherPreviewDiscount: "{value} de desconto no plano {plan}.",
    recommendedBadge: "Melhor custo-benefício",
    perMonth: "por mês",
    perYear: "por ano",
    billingMonthly: "Mensal",
    billingYearly: "Anual",
    billingYearlySavings: "economize até {percent}%",
    free: "Grátis",
    freeNote: "Grátis por 30 dias, depois escolha um plano",
    ctaFree: "Começar grátis",
    ctaPaid: "Assinar",
    ctaLifetime: "Ativar acesso vitalício",
    ctaDaysVoucher: "{days} dias grátis",
    ctaDiscount: "Assinar com desconto",
    checkoutPending: "Pagamento recebido. Estamos confirmando seu acesso.",
    accountTitle: "Sua conta",
    accountLead: "Acesse seus planos, vouchers e a extensão com o mesmo e-mail.",
    emailLabel: "E-mail",
    passwordLabel: "Senha (mínimo de 8 caracteres)",
    emailRequired: "Informe seu e-mail.",
    emailInvalid: "Informe um e-mail válido.",
    passwordTooShort: "A senha deve ter pelo menos 8 caracteres.",
    signIn: "Entrar",
    signUp: "Criar conta",
    signOut: "Sair",
    signedInAs: "Conectado como",
    acceptTerms: "Li e aceito a Política de Privacidade para criar minha conta.",
    privacyLink: "Ler a política",
    authRequired: "Entre ou crie sua conta antes de escolher um plano.",
    confirmationSent: "Confira seu e-mail e confirme a conta antes de entrar.",
    emailLink: "Receber link de acesso por e-mail",
    emailLinkSent: "Se a conta estiver cadastrada, o link de acesso chegará no seu e-mail.",
    invalidCredentials: "E-mail ou senha incorretos. Você também pode receber um link de acesso.",
    signupFailed: "Não foi possível criar a conta. Confira os dados ou tente entrar.",
    termsRequired: "Aceite a Política de Privacidade para criar sua conta.",
    closeModal: "Fechar",
    configUnavailable: "O acesso está temporariamente indisponível. Tente novamente em instantes.",
    rateLimited: "Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente novamente.",
    pricingUnavailable: "Não foi possível carregar os preços oficiais agora.",
    retryPricing: "Tentar carregar novamente",
    loadingPrices: "Carregando preços oficiais…",
    accessActive: "Acesso ativo",
    accessPermanent: "sem data de expiração",
    accessExpires: "válido até",
    installExtension: "Instalar extensão oficial",
    installFabLabel: "Instalar",
    downloadExtensionZip: "Baixar extensão (.zip)",
    downloadExtensionHint: "Não quer esperar a análise da Chrome Web Store? Baixe o pacote, abra chrome://extensions, ative o Modo do desenvolvedor e clique em \"Carregar sem compactação\".",
    packageVersionLine: "Versão do pacote: v{version}",
    storeLiveVersionLine: "Chrome Web Store: v{version}",
    storeReviewPendingNotice: "Em breve na Chrome Web Store: em análise do Google.",
    storeStatusLoading: "Consultando a versão disponível na Chrome Web Store…",
    storeStatusUnavailable: "Não foi possível confirmar agora a versão disponível na Chrome Web Store.",
    storeOutdatedToastTitle: "A versão na Chrome Web Store está desatualizada?",
    paymentProcessing: "Pagamento recebido. Estamos confirmando seu acesso.",
    paymentCanceled: "Checkout cancelado. Nenhuma liberação foi feita.",
    checkoutFailed: "Não foi possível concluir esta etapa. Revise os dados e tente novamente.",
    working: "Aguarde…",
    forgotPassword: "Esqueci minha senha",
    forgotPasswordEmailRequired: "Digite seu e-mail acima para receber o link de redefinição.",
    forgotPasswordSent: "Enviamos um link para redefinir sua senha. Confira seu e-mail.",
    forgotPasswordFailed: "Não foi possível enviar o link agora. Tente novamente em instantes.",
    alreadySubscribed: "Você já tem uma assinatura ativa. Para trocar de plano, fale com o suporte.",
    currentPlanBadge: "Seu plano atual",
    currentPlanCta: "Plano atual",
    unavailableWhileSubscribed: "Indisponível: assinatura ativa",
    nextRenewalOn: "Renova em {date}",
    cancelAccessCta: "Cancelar",
    cancelConfirmTitle: "Cancelar seu plano?",
    cancelConfirmBodySubscription: "Se o último pagamento foi há até 7 dias e for o seu primeiro reembolso, você recebe o valor de volta e o acesso termina agora. Fora disso, você mantém o acesso até {date} e depois volta para o plano grátis.",
    cancelConfirmBodyImmediate: "Seu acesso a este plano será encerrado agora e sua conta volta para o plano grátis.",
    cancelConfirmYes: "Sim, cancelar",
    cancelConfirmBack: "Voltar",
    cancelScheduled: "Cancelamento agendado. Seu acesso continua até {date}.",
    cancelImmediate: "Acesso cancelado. Você voltou para o plano grátis.",
    cancelRefunded: "Assinatura cancelada dentro do prazo de arrependimento. O reembolso integral foi feito no mesmo cartão e aparece na fatura em até 10 dias úteis.",
    cancelUnavailable: "Não foi possível cancelar agora. Tente novamente em instantes.",
    voucherChecking: "Verificando o voucher…",
    voucherNextStepGuest: "Ainda não resgatado. Clique abaixo e crie sua conta (ou entre) para ativar.",
    voucherNextStepSignedIn: "Ainda não resgatado. Clique abaixo para ativar.",
    voucherDomainOnly: "Exclusivo para e-mails {domains}.",
    voucherDomainMismatch: "Você entrou como {email}. Este voucher só vale para e-mails {domains}.",
    voucherDomainNotAllowed: "Este voucher é exclusivo para e-mails {domains}. Entre com um e-mail desse domínio.",
    voucherDomainNotAllowedGeneric: "Este voucher é exclusivo para e-mails de um domínio específico. Entre com um e-mail desse domínio.",
    voucherDomainSignupHint: "Use um e-mail {domains}.",
    voucherCheckFailed: "Não foi possível verificar o voucher agora. Confira sua conexão e tente novamente.",
    voucherClear: "Remover voucher",
    authRequiredWithVoucher: "Entre ou crie sua conta para resgatar o voucher {code} no plano {plan}.",
    confirmationSentWithVoucher: "Enviamos um link para {email}. Abra-o neste mesmo navegador: o voucher {code} será resgatado sozinho no plano {plan}.",
    confirmationSentWithPlan: "Enviamos um link para {email}. Abra-o neste mesmo navegador: o plano {plan} será ativado sozinho.",
    emailLinkSentWithVoucher: "Se a conta existir, enviamos um link para {email}. Abra-o neste mesmo navegador: o voucher {code} será resgatado sozinho no plano {plan}.",
    emailLinkSentWithPlan: "Se a conta existir, enviamos um link para {email}. Abra-o neste mesmo navegador: o plano {plan} será ativado sozinho.",
    resumeWorking: "Conta conectada. Aplicando o voucher {code} no plano {plan}…",
    resumeWorkingNoVoucher: "Conta conectada. Ativando o plano {plan}…",
    resumeFailed: "Não conseguimos concluir automaticamente.",
    resumeExpired: "O voucher {code} ficou salvo por mais de 24 horas. Confira o código abaixo e clique no plano de novo para resgatar.",
    resumeOtherAccount: "O voucher {code} tinha sido salvo para outro e-mail. Confira o código abaixo e clique no plano se quiser resgatá-lo nesta conta.",
    accountConfirmedNoIntent: "E-mail confirmado e conta conectada. Se você aplicou um voucher em outro navegador ou dispositivo, digite o código de novo abaixo e escolha o plano.",
    authLinkError: "O link do e-mail expirou ou já foi usado. Entre com e-mail e senha ou peça um novo link de acesso em \"Entrar\".",
    accessReadyTitle: "Seu acesso está ativo",
    voucherRedeemedTitle: "Voucher resgatado! Seu acesso está ativo",
    accessReadyPlan: "Plano {plan}",
    accessReadyNextStep: "Próximo passo: instale a extensão no Chrome e entre nela com este mesmo e-mail.",
    installFromStore: "Instalar pela Chrome Web Store",
    redirectingToCheckout: "Abrindo o pagamento seguro…",
    voucherNextStepAnyPlan: "Ainda não aplicado. Escolha um plano abaixo para ir ao pagamento com o desconto.",
    voucherPreviewDiscountAnyPlan: "{value} de desconto em qualquer plano.",
    voucherDomainSignupMismatch: "Com este e-mail o voucher {code} não será resgatado. Use um e-mail {domains}.",
    switchAccount: "Trocar de conta",
    checkEmailTitle: "Confira seu e-mail",
    awaitingEmailReminder: "Falta confirmar seu e-mail. Abra o link que enviamos para {email} neste navegador. O voucher {code} será resgatado sozinho.",
    awaitingEmailReminderPlan: "Falta confirmar seu e-mail. Abra o link que enviamos para {email} neste navegador. O plano {plan} será ativado sozinho.",
    accessLoadFailedAfterGrant: "Voucher resgatado. Não conseguimos carregar o botão de instalar agora. Recarregue a página.",
    reloadPage: "Recarregar",
    accountLinkedNoIntent: "Você entrou pelo link do e-mail. Se aplicou um voucher em outro navegador ou dispositivo, digite o código de novo abaixo e escolha o plano.",
    plans: {
      "smoke-test": {
        name: "Smoke Test",
        tagline: "Para testar se a ideia funciona pra você",
        features: [
          "Toolbar completa em qualquer site",
          "1 workspace (cliente/projeto/produto)",
          "Evidências básicas (screenshot + marcadores)",
          "Contador de caracteres e Multiclick",
          "Suporte por e-mail",
        ],
      },
      "regression-runner": {
        name: "Regression Runner",
        tagline: "Para quem testa todo santo dia",
        features: [
          "Tudo do Smoke Test",
          "Workspaces ilimitados",
          "Gravação de evidências em vídeo",
          "Inspectors de rede + JSON Studio",
          "Validador de campos e Auto preenchimento (dados de teste sintéticos)",
        ],
      },
      "root-cause-analyst": {
        name: "Root Cause Analyst",
        tagline: "Para times que investigam a causa do bug",
        features: [
          "Tudo do Regression Runner",
          "Breakpoint Viewer em tela cheia",
          "Freeze Clock + Force HTTP",
          "Macro Studio (gravação, replay e exportação Playwright)",
          "Capturar Elementos (CSV com CSS/XPath para automação)",
          "Importação/exportação de workspace em equipe",
          "Suporte prioritário",
        ],
      },
      "release-manager": {
        name: "Release Manager",
        tagline: "Acesso completo, sem limites",
        features: [
          "Tudo do Root Cause Analyst",
          "Key View (atalhos, digitação e mouse na tela)",
          "Uso ilimitado em todos os recursos",
          "Múltiplos times e workspaces compartilhados",
          "Onboarding dedicado",
        ],
      },
    },
  },
  support: {
    title: "Achou um bug ou tem uma ideia?",
    body: "Mande print, passos e o que você esperava ver. Toda mensagem é lida e as boas ideias entram no roadmap.",
    cta: "Enviar mensagem",
    customTitle: "Precisa de algo sob medida?",
    customBody: "Integrações, workspaces corporativos, SSO ou relatórios próprios. Conte o que o time precisa e montamos uma proposta.",
    customCta: "Falar sobre meu projeto",
  },
  footer: {
    colProduct: "Produto",
    colTrust: "Confiança",
    navAbout: "Sobre",
    navPricing: "Planos",
    navSupport: "Suporte",
    navPrivacy: "Política de Privacidade",
    navIp: "Propriedade Intelectual",
    navTerms: "Termos de Uso",
    navTrust: "Permissões e segurança",
    allRightsReserved: "Todos os direitos reservados.",
    creditPrefix: "Feito por",
    hq: "Sede administrativa em Campinas/SP",
    supportLabel: "Suporte",
    contactLabel: "Comercial",
    tagline: "De QA para QA. Ou melhor, para qualquer um.",
    ctaTitle: "Comece a testar hoje",
    ctaBody: "Instale, abra qualquer site e mande seu primeiro relatório em poucos minutos.",
    colContact: "Fale com a gente",
  },
  legal: {
    eyebrow: "Propriedade Intelectual",
    title: "Propriedade Intelectual",
    lead: "Este documento descreve a titularidade e os direitos relacionados à QA Toolbar Sandbox.",
    ownershipTitle: "Titularidade",
    ownershipBody: "A QA Toolbar Sandbox, incluindo seu código-fonte, arquitetura, documentação, interfaces, textos, identidade visual e funcionalidades originais, foi criada por Matheus Alves Bonotto Santos, sendo protegida pela legislação brasileira aplicável a direitos autorais e a programas de computador (Lei nº 9.609/1998 e Lei nº 9.610/1998).",
    usageTitle: "Uso autorizado e restrições",
    usageBody: "O uso da QA Toolbar Sandbox é regido pelos Termos de Uso do produto. Salvo autorização expressa, é vedada a cópia, redistribuição, revenda, sublicenciamento, engenharia reversa além do permitido em lei, ou criação de produto derivado a partir do código-fonte ou da identidade visual da QA Toolbar Sandbox.",
    registrationTitle: "Registro de programa de computador",
    thirdPartyTitle: "Conteúdo de terceiros",
    thirdPartyIntro: "Tecnologias usadas no produto, organizadas por finalidade e titularidade.",
    thirdPartyItems: [
      { name: "React e React DOM", purpose: "Interface da Landing Page e do Admin.", license: "Meta · MIT" },
      { name: "Supabase JS", purpose: "Autenticação e comunicação segura com os dados da conta.", license: "Supabase · MIT" },
      { name: "Stripe", purpose: "Checkout e processamento dos pagamentos.", license: "Serviço externo · termos próprios" },
      { name: "Bootstrap Icons e fontes abertas", purpose: "Ícones da interface e as fontes Bricolage Grotesque, Inter Tight e JetBrains Mono da Landing Page.", license: "MIT · SIL Open Font License 1.1" },
      { name: "Vite e TypeScript", purpose: "Build, tipagem e desenvolvimento do frontend.", license: "Open source · MIT / Apache-2.0" },
      { name: "Vitest, Playwright e Archiver", purpose: "Testes, automação e empacotamento.", license: "Open source · licenças permissivas" },
    ],
    thirdPartyBody: "A QA Toolbar Sandbox utiliza componentes gratuitos e publicamente disponíveis, principalmente React e React DOM (interface), React Router (navegação), Supabase JS (autenticação e dados), Bootstrap Icons (ícones), além de Vite, TypeScript, Vitest, Playwright e Archiver no desenvolvimento, testes e empacotamento. Esses projetos são open source e distribuídos sob licenças permissivas, principalmente MIT ou Apache-2.0. Gratuito e público não significa domínio público: cada componente, marca e autoria continua pertencendo aos respectivos titulares e sujeito à licença original. A extensão usa fontes do próprio sistema operacional. A Landing Page usa as fontes abertas Bricolage Grotesque, Inter Tight e JetBrains Mono (SIL Open Font License 1.1), servidas pelo próprio site, sem chamar serviços de fontes externos. Serviços como Google Chrome, Chrome Web Store, GitHub, Supabase e Stripe pertencem aos respectivos titulares e seguem seus próprios termos. A QA Toolbar Sandbox reconhece e agradece publicamente a contribuição dessas comunidades e fornecedores; nenhum crédito implica patrocínio, parceria ou endosso.",
    contactTitle: "Contato jurídico",
    contactBody: "Dúvidas sobre propriedade intelectual, licenciamento ou denúncias de uso não autorizado podem ser enviadas para suporte@squidev.com.br.",
    languageNote: "A versão em português prevalecerá em caso de divergência de interpretação relacionada ao registro brasileiro.",
    statusLoading: "Consultando o status público do registro…",
    statusUnavailable: "O status público do registro está temporariamente indisponível. Nenhum número ou situação será presumido; tente novamente mais tarde.",
    status: {
      preparation: {
        title: "Registro de software em preparação",
        body: "O processo de registro de programa de computador da {software} está sendo preparado perante o INPI.",
      },
      payment_pending: {
        title: "Registro de software em andamento",
        body: "O processo de registro de programa de computador da {software} está em andamento perante o Instituto Nacional da Propriedade Industrial (INPI).",
      },
      protocolled: {
        title: "Pedido protocolado no INPI",
        body: "O pedido de registro de programa de computador da {software} foi protocolado no INPI sob o processo nº {process}, em {date}.",
      },
      registered: {
        title: "Programa de computador registrado no INPI",
        body: "{software} é um programa de computador registrado no INPI sob o nº {number}, concedido em {date}. Titular: {holder}.",
        disclaimer: "O registro refere-se à proteção jurídica do programa de computador e não representa certificação, homologação ou aprovação técnica do produto pelo INPI.",
      },
    },
  },
  terms: {
    eyebrow: "Termos de Uso",
    title: "Termos de uso do QA Toolbar Sandbox",
    lead: "As regras de uso da extensão e da assinatura, em linguagem direta.",
    effectiveDate: "Versão 1, vigente desde 17 de novembro de 2026.",
    sections: [
      { title: "1. Quem fornece", body: "O QA Toolbar Sandbox é fornecido por Matheus Bonotto, CNPJ 54.708.257/0001-21. Atendimento: suporte@squidev.com.br, com resposta em até 5 dias úteis." },
      { title: "2. O serviço", body: "Extensão do Chrome com ferramentas para testes de software. Ela ajuda o trabalho de QA, mas não garante que o seu produto fique livre de defeitos." },
      { title: "3. Planos, preço e renovação", body: "O preço, a periodicidade (mensal ou anual) e o que cada plano inclui aparecem na página de planos antes da compra. A assinatura renova automaticamente ao fim de cada período, pelo mesmo valor, até você cancelar. Reajustes são avisados por e-mail com 30 dias de antecedência e você pode cancelar antes de valerem." },
      { title: "4. Cancelamento", body: "Cancele quando quiser em Minha conta, na extensão ou na página. O acesso continua até o fim do período já pago e não há novas cobranças." },
      { title: "5. Arrependimento e reembolso", body: "Você pode desistir em até 7 dias da contratação ou da renovação (14 dias para consumidores da União Europeia), com reembolso integral, cancelando em Minha conta ou escrevendo para suporte@squidev.com.br. Ao cancelar no prazo, o reembolso é feito na hora, no mesmo cartão. O reembolso automático vale uma vez por conta, e-mail e cartão; pedidos repetidos ou com contestação aberta são analisados pelo suporte. Depois desse prazo, o cancelamento só interrompe as próximas cobranças." },
      { title: "6. Uso aceitável", body: "Use a extensão só em sistemas que você tem autorização para testar. É proibido usá-la para invadir, fraudar, coletar dados de terceiros sem base legal, fazer engenharia reversa do serviço ou revender o acesso." },
      { title: "7. Conta e vouchers", body: "Você cuida da sua senha e do acesso à sua conta. Vouchers e prêmios são pessoais, não têm valor em dinheiro e podem ser cancelados em caso de abuso." },
      { title: "8. Responsabilidade", body: "Para consumidores, valem integralmente as regras do Código de Defesa do Consumidor. Para empresas, a responsabilidade fica limitada ao valor pago nos últimos 12 meses, salvo dolo ou culpa grave." },
      { title: "9. Suspensão e encerramento", body: "Podemos suspender o acesso em caso de uso ilícito ou falta de pagamento, sempre com aviso. Se o serviço for encerrado, avisamos com 30 dias de antecedência." },
      { title: "10. Lei e foro", body: "Lei brasileira. Para consumidores, foro do seu domicílio; na União Europeia, sem prejuízo das normas de proteção do seu país. Para empresas, foro da comarca da sede do fornecedor. Mudanças nestes termos são avisadas antes de valer." },
    ],
    checkoutNote: "Assinatura com renovação automática. Cancele quando quiser. Arrependimento em até 7 dias com reembolso integral.",
  },
  privacy: {
    back: "Voltar para a página inicial",
    eyebrow: "Política de Privacidade",
    title: "O que o QA Toolbar Sandbox pede ao seu navegador",
    lead: "Esta página explica, em linguagem direta e completa, quais permissões a extensão solicita, quais dados coletamos, como os processamos, onde ficam armazenados e com quem (se alguém) são compartilhados.",
    effectiveDate: "Versão 2, vigente desde 17 de novembro de 2026.",
    permissionsTitle: "Permissões solicitadas",
    permissions: [
      { name: "storage", reason: "Guardar seu workspace (clientes, projetos, produtos, ambientes) localmente no navegador, sem enviar para servidores externos." },
      { name: "scripting", reason: "Injetar a barra de QA e as ferramentas de teste na página que você está visitando, sob seu comando." },
      { name: "tabs", reason: "Saber em qual aba a barra deve aparecer e capturar screenshots da aba ativa quando você aciona o botão de evidência." },
      { name: "host_permissions (todos os sites)", reason: "Permitir que você use a extensão em qualquer site por padrão. Você pode restringir isso nas configurações da extensão." },
      { name: "contextMenus", reason: "Adicionar itens ao menu de botão direito do mouse (ex.: \"Revelar test-id, seletor e XPath\", \"Preencher com dado fake\") para acesso rápido às ferramentas sem precisar abrir a barra." },
      { name: "alarms", reason: "Agendar uma nova tentativa de verificação de acesso/assinatura quando a rede falha temporariamente, sem manter a extensão constantemente ativa em segundo plano." },
      { name: "declarativeNetRequestWithHostAccess", reason: "Usada só no Breakpoint Viewer, para que a visualização de celular receba o identificador de navegador de um celular e o site mostre a versão mobile. Vale apenas para essa visualização, dentro da aba do viewer, e é desfeita ao fechá-lo. Não lê nem altera outras páginas, abas ou requisições, e não gera aviso novo na instalação." },
      { name: "externally_connectable (qatoolbarsandbox.web.app)", reason: "Permitir que a landing page oficial entregue sua sessão de login para a extensão quando você entra pelo site, sem reenviar sua senha." },
    ],
    dataCategoriesTitle: "Categorias de dados tratadas",
    dataCategoriesBody: "Identificação pessoal: e-mail usado para criar e acessar a conta. Autenticação: senha durante o login, token de sessão e credenciais exclusivamente sandbox que o próprio usuário salva no workspace local. Informações financeiras: status da assinatura e meios de pagamento exclusivamente sandbox salvos localmente; os dados reais do cartão são informados diretamente ao Stripe. Histórico e recursos da Web: URL, título, domínio e requisições da página atual quando necessários a uma ferramenta visível. Atividade do usuário: cliques, teclas, mouse e rolagem somente enquanto o usuário ativa gravação, inspeção, Key View ou ferramenta equivalente. Conteúdo do site: textos, elementos HTML, links, imagens, respostas de API e screenshots selecionados pelo usuário para testar ou produzir evidências. Não coletamos dados de saúde, localização precisa nem comunicações pessoais.",
    collectionTitle: "1. Coleta de dados",
    collectionBody: "Para cumprir seu propósito de ferramenta de QA, a extensão processa, sempre localmente, no seu navegador, e nunca enviado aos nossos servidores, a atividade que você gera nas páginas que está testando (cliques, teclas digitadas, posição do mouse, requisições de rede observadas) e o conteúdo dessas páginas (textos, elementos da estrutura HTML, capturas de tela, respostas de API) exatamente quando você aciona uma ferramenta como Click Spy, Key View, Captura de Elementos, Inspectors ou Screenshot. Esse processamento local é o propósito central do produto: ajudar você a observar e documentar o comportamento de sites que você mesmo está testando. Separadamente, para autenticação e cobrança, coletamos e enviamos aos nossos servidores apenas: e-mail e senha ao criar conta ou entrar (a senha nunca é armazenada em texto puro, é processada com hashing pelo serviço de autenticação do Supabase antes de qualquer armazenamento); dados de pagamento (cartão etc.) inseridos diretamente na página segura do Stripe, que nunca passam pelos nossos servidores nem pela extensão; o código de um voucher, se você aplicar um; e, caso você participe voluntariamente de uma campanha de indicação, o link público e o feedback enviados. O restante do conteúdo do seu workspace, clientes, projetos, produtos, ambientes, contas de teste, macros, também fica só no seu navegador. Exceção, Multi Testador: quando você cria ou entra numa sala, enviamos ao nosso servidor (Supabase Realtime) seu apelido, sua cor, a URL da página, a posição do cursor, os cliques compartilhados, o chat e as ações propostas, que ficam visíveis para os participantes da sala.",
    processingTitle: "2. Processamento",
    processingBody: "Seu login é processado pelas funções de autenticação do Supabase, que verificam e-mail/senha e devolvem um token de sessão temporário. A extensão consulta periodicamente (a cada poucos minutos, com cache local) se sua assinatura está ativa, para saber quais ferramentas liberar, essa verificação usa apenas o token de sessão, nunca seu e-mail ou senha novamente. Pagamentos são processados inteiramente pelo Stripe; recebemos de volta somente o status da cobrança (ativo, atrasado, cancelado), nunca o número do cartão. Screenshots e evidências são capturados localmente pelo navegador e baixados direto para o seu computador, não passam por nenhum servidor nosso.",
    storageTitle: "3. Armazenamento",
    storageBody: "Workspace, macros, credenciais de contas de teste e meios de pagamento sandbox ficam somente no chrome.storage.local do seu navegador, vinculados ao seu perfil do Chrome. Screenshots e demais evidências são gerados localmente e baixados como arquivos para o destino escolhido pelo navegador; não são guardados pelo nosso servidor. Uma cópia local da sua sessão de login e do status do plano também fica em chrome.storage.local, como cache do que o servidor já devolveu. E-mail, hash da senha, dados de assinatura, vouchers e participações voluntárias em campanhas ficam no Supabase. Dados reais de pagamento ficam exclusivamente no Stripe e nunca tocam nossa infraestrutura.",
    sharingTitle: "4. Compartilhamento com terceiros",
    sharingBody: "Nunca vendemos, alugamos ou compartilhamos seus dados com anunciantes, corretores de dados ou para publicidade ou rastreamento. Supabase recebe e-mail, credenciais de autenticação, sessão, assinatura, vouchers e dados de campanhas para autenticar a conta e operar o backend. Stripe recebe diretamente os dados reais de pagamento, e-mail e informações necessárias ao checkout, à assinatura, a reembolsos e à prevenção de fraude. Resend recebe o endereço de e-mail e o conteúdo operacional necessário para entregar confirmações, recuperação de senha, códigos de segurança e avisos de pagamento. Google Firebase Hosting hospeda a página pública e pode processar dados técnicos de conexão, como endereço IP e registros HTTP. Esses fornecedores ficam nos EUA; a transferência internacional se apoia em cláusulas contratuais padrão (LGPD art. 33, II; GDPR art. 46). Esses fornecedores atuam somente para prestar o serviço e segundo seus próprios termos e políticas. Também podemos compartilhar o mínimo necessário por obrigação legal, proteção contra fraude ou segurança. Conteúdo de páginas testadas, screenshots, credenciais sandbox e meios de pagamento sandbox não são compartilhados com esses fornecedores.",
    retentionTitle: "5. Retenção de dados",
    retentionBody: "Enquanto sua conta estiver ativa, mantemos e-mail e dados de assinatura para prestar o serviço. Registros fiscais e de pagamento: 5 anos. Registros de acesso: 6 meses (Marco Civil da Internet, art. 15). Contadores de limite de uso (com o IP em hash, nunca o IP puro): até 24 horas. Chat e votos do Multi Testador: guardados até você excluir a conta. Ao excluir sua conta pela seção \"Minha conta\" das Configurações, cancelamos qualquer assinatura ativa e apagamos seus dados pessoais, mantendo só o que a lei obriga, pelo prazo acima. O conteúdo do seu workspace pode ser apagado a qualquer momento na própria extensão, já que fica só no seu navegador.",
    rightsTitle: "6. Seus direitos (LGPD)",
    rightsBody: "Você pode acessar, corrigir, exportar ou excluir seus dados a qualquer momento pela seção \"Minha conta\", ou pedir pelo e-mail suporte@squidev.com.br. Bases legais: execução do contrato (conta, assinatura e Multi Testador), cumprimento de obrigação legal (registros fiscais e de acesso) e legítimo interesse (segurança, prevenção de fraude e limites de uso). Você pode reclamar à ANPD (gov.br/anpd) ou, na União Europeia, à autoridade de proteção de dados do seu país.",
    securityTitle: "7. Segurança",
    securityBody: "Toda transmissão entre a extensão, a landing page, o Supabase e o Stripe utiliza HTTPS. Senhas reais não são registradas em logs nem armazenadas em texto puro. Tokens de sessão ficam no armazenamento local da extensão e são enviados somente aos endpoints autenticados do serviço. Campos sensíveis são mascarados na interface, e screenshots, conteúdo de páginas, credenciais sandbox e meios de pagamento sandbox não são enviados aos nossos servidores. Nenhum JavaScript ou WebAssembly remoto é executado pela extensão.",
    limitedUseTitle: "8. Uso Limitado: Chrome Web Store",
    limitedUseBody: "O uso e a transferência de informações recebidas pela QA Toolbar Sandbox obedecem à Política de Dados do Usuário da Chrome Web Store, incluindo os requisitos de Uso Limitado. Usamos os dados somente para fornecer ou melhorar as ferramentas de QA solicitadas pelo usuário, autenticar a conta, verificar o acesso contratado, processar pagamentos e cumprir obrigações legais e de segurança. Não vendemos dados, não os usamos para publicidade personalizada, perfil comercial, avaliação de crédito ou empréstimos e não permitimos leitura humana, salvo com consentimento específico do usuário, por necessidade de segurança ou por obrigação legal.",
    contactTitle: "Contato",
    contactBody: "Controlador: Matheus Bonotto, CNPJ 54.708.257/0001-21. Encarregado e atendimento: suporte@squidev.com.br. Respondemos em até 15 dias (LGPD, art. 19).",
  },
  trust: {
    back: "Voltar",
    title: "O que a extensão acessa e o que acontece com seus dados",
    lead: "Sem letra miúda: cada permissão tem um motivo e uma ferramenta visível por trás.",
    factsTitle: "Em resumo",
    facts: [
      { title: "O que fica no seu navegador", body: "Workspace, contas de teste, macros, screenshots e gravações. Nada disso é enviado para nós." },
      { title: "O que chega até nós", body: "Seu e-mail, o status do plano e os vouchers. Se você participar, também a campanha de pontos e o que compartilhar numa sala do Multi Testador." },
      { title: "Quem cuida do pagamento", body: "O Stripe. O número do cartão nunca passa por nós nem pela extensão: recebemos só se a assinatura está ativa." },
      { title: "Como apagar tudo", body: "Em Minha conta, excluir a conta cancela a assinatura e apaga seus dados pessoais. Ficam só os registros fiscais que a lei obriga a guardar." },
    ],
    architectureEyebrow: "Como os dados circulam",
    architectureTitle: "Três aplicações, um serviço de conta, nenhuma surpresa",
    architectureLead: "Landing page, painel administrativo e extensão conversam com o mesmo serviço de conta.",
    architectureFootnote: "Não existe servidor intermediário escondido.",
    permissionsAnchorTitle: "Cada permissão e o motivo",
    simpleExplanationBody: "Algumas ferramentas precisam ler a página aberta para achar elementos, capturar evidência ou ver requisições. O aviso do Chrome mostra o acesso máximo permitido; a extensão só usa esse acesso quando você liga a ferramenta.",
    securityAnchorTitle: "Como protegemos seus dados",
    securityPoints: [
      "Toda comunicação entre a extensão, o site e os serviços de conta e pagamento usa HTTPS.",
      "Senhas não ficam guardadas em texto puro nem aparecem em registros.",
      "Campos sensíveis aparecem mascarados na barra.",
      "Screenshots, conteúdo das páginas testadas e dados sandbox não saem do seu navegador.",
      "A extensão não executa código baixado da internet.",
    ],
    fullPolicyLinkLabel: "Ver a política de privacidade completa",
  },
  resetPassword: {
    eyebrow: "QA Toolbar Sandbox",
    title: "Redefinir senha",
    lead: "Escolha uma nova senha para sua conta.",
    newPasswordLabel: "Nova senha",
    confirmPasswordLabel: "Repetir nova senha",
    submit: "Concluir",
    working: "Aguarde…",
    success: "Senha atualizada. Você já pode entrar com a nova senha.",
    successCta: "Voltar para o início",
    mismatch: "As senhas não coincidem.",
    tooShort: "A senha precisa ter pelo menos 8 caracteres.",
    invalidLink: "Este link de redefinição é inválido ou expirou. Solicite um novo em \"Esqueci minha senha\".",
    genericError: "Não foi possível atualizar sua senha agora. Tente novamente.",
    backLink: "Voltar para o início",
  },
  notFound: {
    title: "Página não encontrada",
    body: "O endereço informado não existe ou foi movido.",
    back: "Voltar ao início",
  },
};

const es: Dictionary = {
  meta: {
    title: "QA Toolbar Sandbox | Pruebas manuales con sabor automático",
    description: "Extensión de Chrome para probar sitios: marca lo que funcionó y lo que falló, toma capturas, graba la pantalla y genera un informe sin salir de la página.",
    pageNavigation: "Navegación de la página",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    languageSelector: "Idioma",
    languageOption: (language) => `Cambiar idioma a ${language}`,
    skipToContent: "Saltar al contenido",
    onThisPage: "En esta página",
    themeNames: { system: "tema del sistema", light: "tema claro", dark: "tema oscuro" },
    themeToggle: (current, next) => `Tema actual: ${current}. Cambiar a ${next}`,
  },
  nav: {
    home: "Inicio",
    about: "Acerca de",
    semiauto: "Semiautomático",
    features: "Herramientas",
    pricing: "Planes",
    support: "Soporte",
    install: "Entrar",
    installGuest: "Crear cuenta e instalar",
    myAccount: "Mi cuenta",
    navSignOut: "Salir",
  },
  hero: {
    title: "Prueba cualquier sitio y muestra qué falló",
    lead: "Una extensión de Chrome que pone una barra sobre el sitio que estás probando. Marca lo que funcionó y lo que falló, toma capturas, graba la pantalla y envía a tu equipo un informe listo.",
    ctaPricing: "Ver planes",
    ctaPermissions: "Qué accede la extensión",
  },
  how: {
    title: "Cómo funciona",
    lead: "Usas el sitio como siempre. La extensión anota lo que viste y lo convierte en un informe.",
    steps: [
      { title: "Instala y abre el sitio", body: "Después de instalar la extensión, abre el sitio que quieres probar. La barra azul aparece arriba de la página." },
      { title: "Marca lo que funciona y lo que falla", body: "Haz clic en el visto de la barra y luego en el campo que funcionó: aparece un marcador verde. Haz clic en la X y luego en el botón con problema: el marcador queda rojo." },
      { title: "Guarda la prueba", body: "Toma una captura de la página con los marcadores o graba la pantalla. El tiempo de grabación aparece en la propia barra." },
      { title: "Genera el informe", body: "La extensión junta los resultados y las pruebas en un informe listo para enviar a quien va a corregir." },
    ],
    mock: { url: "tienda-ejemplo.com/checkout", heading: "Finalizar compra", name: "Nombre", email: "Correo", zip: "Código postal", pay: "Pagar", tools: "Herramientas", reportTitle: "Informe de la prueba", passItem: "Campo Nombre acepta el texto", failItem: "Botón Pagar no responde", shotName: "evidencia_pagina.png", videoName: "Video 00:12", ready: "Listo para enviar" },
  },
  marquee: ["pass", "fail", "blocked", "captura", "video", "informe"],
  simulator: {
    hint: "Simula el cambio de contexto y usa las herramientas de prueba: todo funciona de verdad aquí dentro.",
    illustrationBadge: "Ilustración interactiva: no es la extensión real instalada",
    client: "Cliente",
    project: "Proyecto",
    product: "Producto",
    environment: "Entorno",
  },
  mockToolbar: {
    testStatus: "Test Status",
    testStatusTitle: "Registrar estado de la prueba",
    pass: "Marcador Pass",
    fail: "Marcador Fail",
    note: "Texto",
    shape: "Formas",
    clearAll: "Limpiar",
    screenshot: "Capturar pantalla",
    recordStart: "Iniciar grabación de evidencia",
    recordStop: "Detener grabación",
    tools: "Herramientas",
    clickSpy: "Click Spy",
    freezeClock: "Freeze Clock",
    forceHttp: "Force HTTP",
    inspectors: "Inspectors",
    jsonStudio: "JSON Studio",
    breakpointViewer: "Breakpoint Viewer",
    simulateRequest: "Simular solicitud",
    newNote: "Nueva nota",
    frozenSuffix: "(congelado)",
    minimize: "Minimizar",
    restore: "Mostrar barra",
    remove: "Quitar",
    edit: "Editar",
    save: "Guardar",
    notePlaceholder: "Escribe aquí...",
    statusPass: "Pass",
    statusFail: "Fail",
    statusBlocked: "Blocked",
    statusLimitation: "Limitation",
  },
  toast: {
    screenshotCaptured: "Captura de pantalla realizada.",
    recorded: (elapsed) => `Evidencia grabada (${elapsed}).`,
    clickSpyOn: "Click Spy activo: pasa el mouse por los elementos de la página.",
    clickSpyOff: "Click Spy desactivado.",
    freezeOn: "Reloj congelado en la hora actual.",
    freezeOff: "Reloj reanudado.",
    forceHttp: "Force HTTP simulado: la próxima solicitud devolverá 500.",
    requestCaptured: "Solicitud JSON capturada por los Inspectors.",
    statusRecorded: (label) => `Estado registrado: ${label}`,
    inspectorsCount: (count) => `${count} solicitud(es) capturada(s) hasta ahora.`,
    inspectorsEmpty: 'Ninguna solicitud capturada todavía. Haz clic en "Simular solicitud".',
    jsonStudio: "JSON Studio: disponible en la extensión completa.",
    breakpointViewer: "Breakpoint Viewer a pantalla completa: disponible en la extensión completa.",
  },
  about: {
    title: "Antes, la prueba vivía en seis pestañas",
    lead: "La extensión funciona en la propia página. El contexto de la prueba queda arriba y la evidencia sale lista para la tarjeta.",
    beforeLabel: "Sin la barra",
    afterLabel: "Con la barra",
    before: [
      "Una hoja de cálculo abierta solo para recordar el entorno",
      "Captura pegada y marcada en otro programa",
      "La pestaña Network entera para encontrar una respuesta",
      "La contraseña de prueba perdida en una nota compartida",
    ],
    after: [
      "Cliente, proyecto y entorno fijos arriba de la página",
      "Captura con marcador Pass o Fail en el punto exacto",
      "Solo las solicitudes que filtraste para ese entorno",
      "Cuentas sandbox enmascaradas y ligadas al entorno activo",
    ],
  },
  semiauto: {
    title: "Pruebas manuales, rutina automatizada",
    body: "La barra se encarga de lo repetitivo: contexto, evidencia, captura de red y reloj. Tú conservas el criterio que ninguna automatización reemplaza.",
    wordmark: "semiauto",
  },
  features: {
    title: (count) => `${count} herramientas en el mismo menú`,
    lead: "Filtra por tu rol en el equipo o busca por nombre. Abre una herramienta para ver cómo funciona.",
    roleLabel: "Filtrar por rol",
    roles: { all: "Todas", qa: "QA manual", dev: "Dev", automation: "Automatización", demo: "Demostración" },
    searchLabel: "Buscar herramienta",
    searchPlaceholder: "Ej.: JSON, contraseña, móvil",
    results: (count) => (count === 1 ? "1 herramienta" : `${count} herramientas`),
    empty: (query) => `No encontramos herramientas para "${query}".`,
    clearFilters: "Limpiar filtros",
    showAll: (count) => `Mostrar todas (${count})`,
    showLess: "Mostrar menos",
    groups: {
      evidence: {
        title: "Evidencias y resultado de la prueba",
        description: "Registra lo que pasó sin salir de la página ni abrir otra herramienta.",
      },
      inspection: {
        title: "Depuración e inspección técnica",
        description: "Observa red, JSON y comportamiento responsivo sin abrir el DevTools.",
      },
      productivityKit: {
        title: "Kit de productividad QA",
        description: "Tareas repetitivas de formularios, resueltas en segundos.",
      },
      macroStudio: {
        title: "Automatización declarativa",
        description: "Graba una vez, reproduce siempre, sin escribir una línea de código.",
      },
      stepsRecorder: {
        title: "Documentación de pruebas",
        description: "Registra pasos numerados o Gherkin y exporta resultados esperados en CSV.",
      },
      keyView: {
        title: "Key View",
        description: "Muestra en pantalla lo que estás escribiendo y clicando, en tiempo real.",
      },
      elementCapture: {
        title: "Capturar Elementos",
        description: "Exporta un CSV con selector CSS y XPath de cada elemento de la página, para el equipo de automatización.",
      },
      sandboxData: {
        title: "Cuentas y datos sandbox",
        description: "Credenciales y tarjetas de prueba a mano, nunca expuestas por error.",
      },
    },
    items: {
      testStatus: {
        title: "Test Status",
        short: "Marca Pass, Fail, Blocked o Limitation con un clic.",
        details: "Un menú con cuatro estados (Pass, Fail, Blocked y Limitation) registra el resultado del caso de prueba directo en la página, con la URL y la hora, sin copiarlo a mano a una hoja de cálculo mientras el contexto sigue fresco en pantalla.",
      },
      passFail: {
        title: "Marcadores Pass/Fail",
        short: "Señala exactamente dónde un elemento pasó o falló.",
        details: "Haz clic en cualquier punto de la página para dejar un marcador visual de aprobación o fallo ahí mismo, ideal para apuntar con precisión qué botón, campo o sección falló antes de tomar la captura de evidencia.",
      },
      notesShapes: {
        title: "Texto y formas",
        short: "Anotaciones de texto y resaltados dibujados sobre la página.",
        details: "Notas de texto arrastrables y formas de resaltado se superponen a la página real, permitiendo documentar un bug con contexto visual completo, sin necesitar otra pestaña para escribir la descripción del problema. Las formas suman efecto de desenfoque además de color, en rectángulo, cuadrado o círculo.",
      },
      line: {
        title: "Línea con flecha",
        short: "Dibuja una línea apuntando exactamente a lo que importa.",
        details: "Elige Línea en el menú Forma y arrastra de un punto a otro. Después, redimensiona desde el extremo y elige flecha, triángulo, punto relleno, hueco o sin punta, ideal para relacionar dos elementos en una misma evidencia.",
      },
      blurElements: {
        title: "Difuminar elementos",
        short: "Oculta datos sensibles en pantalla sin esconder el resto del diseño.",
        details: "Difumina cualquier elemento desde la herramienta o el menú contextual antes de capturar o grabar. El historial muestra lo que está protegido y permite quitar cada difuminado individualmente, manteniendo visible el resto de la pantalla.",
      },
      holofote: {
        title: "Modo Foco",
        short: "Oscurece la pantalla alrededor del cursor para guiar la atención.",
        details: "Mantén presionada la tecla Ctrl durante 2 segundos en cualquier momento para encender un foco que sigue al mouse, con tamaño, oscurecimiento y desenfoque configurables. Útil en presentaciones y videos de demostración.",
      },
      screenshot: {
        title: "Captura de pantalla",
        short: "Captura instantánea con un clic.",
        details: "Genera la evidencia de captura en el momento exacto de la prueba, ya con los marcadores y anotaciones visibles, lista para adjuntar al ticket o a la tarjeta del board.",
      },
      recording: {
        title: "Grabación de evidencias",
        short: "Graba la pantalla en video mientras pruebas.",
        details: "Elige MP4 navegable, con audio y controles de duración, o GIF optimizado sin audio: hasta 15 segundos se descarga directamente; por encima, la extensión genera un ZIP con partes de 15 segundos nombradas y ordenadas. Si Chrome no ofrece MP4 real, se guarda correctamente como WebM.",
      },
      inspectors: {
        title: "Monitor de endpoint",
        short: "Lista en vivo de las respuestas de API relevantes para tu prueba.",
        details: "Captura llamadas de red que coinciden con patrones de URL configurados por entorno, solo lo que importa para tu prueba aparece, filtrable por método, estado y origen, sin el ruido de una pestaña de Network genérica del navegador.",
      },
      jsonStudio: {
        title: "JSON Studio",
        short: "Formatea, comprime y copia payloads JSON.",
        details: "Abre cualquier respuesta capturada ya formateada y legible, con acceso directo para compactar o copiar, sin pegar el JSON crudo en un sitio externo cada vez que necesitas leer una respuesta de API.",
      },
      forceHttp: {
        title: "Simular HTTP",
        short: "Simula respuestas de error (400, 404, 500...) bajo demanda.",
        details: "Fuerza la próxima respuesta de red a simular un estado de error específico, para probar cómo se comporta la pantalla en escenarios de fallo sin tumbar el backend ni esperar a que ocurra un error real.",
      },
      errorMonitor: {
        title: "Monitor de errores",
        short: "Registra automáticamente los errores HTTP que ocurran en la página.",
        details: "Muestra en tiempo real, con un contador en la barra, cada respuesta de red con estado de error que la página realmente dispare, sin configurar nada, filtrable por estado y origen, para que notes una falla silenciosa antes de que se convierta en un bug reportado por otra persona.",
      },
      freezeClock: {
        title: "Detener tiempo",
        short: "Congela la fecha/hora del navegador en el momento que elijas.",
        details: "Fija el reloj de la página en un instante específico para probar reglas dependientes de fecha (promociones, expiración, zona horaria) de forma determinística, sin cambiar la fecha de todo el sistema operativo.",
      },
      clickSpy: {
        title: "Clic espía",
        short: "Resalta visualmente cada elemento clicable al pasar el mouse.",
        details: "Contornea en tiempo real cualquier elemento clicable bajo el cursor, útil para mapear rápidamente el área clicable real de un componente antes de escribir un paso de prueba.",
      },
      breakpointViewer: {
        title: "Simulador de dispositivos",
        short: "Mira la misma página en varios tamaños de pantalla a la vez.",
        details: "Renderiza la página lado a lado en marcos de laptop y celular sincronizados, para detectar problemas de diseño responsivo sin redimensionar la ventana ni alternar dispositivos en el DevTools.",
      },
      pixelPerfect: {
        title: "Regla",
        short: "Líneas guía y una regla inteligente para verificar alineaciones píxel a píxel.",
        details: "Actívalo para ver líneas guía (cruz, horizontal o vertical, color y grosor configurables) siguiendo al mouse, y haz clic en cualquier punto para fijar una regla inteligente que mide la distancia exacta hasta el cursor, ajustable con precisión de 1px con el scroll. Inspirado en Screen Ruler de PowerToys.",
      },
      languageValidator: {
        title: "Validador de textos/i18n",
        short: "Compara los textos visibles de la página con un archivo JSON de idioma.",
        details: "Importa un JSON de idioma y mira lado a lado qué textos de la pantalla son iguales, están ausentes o difieren del archivo oficial. Vuelve a validar después de navegar en una SPA sin reenviar el archivo, útil para detectar texto olvidado en portugués en una pantalla que debería estar en español o inglés.",
      },
      characterCounter: {
        title: "Contador de caracteres",
        short: "Cuenta caracteres, palabras, líneas y bytes UTF-8.",
        details: "Mide el texto seleccionado en la página (o cualquier texto pegado) con y sin espacios, directo en la barra, sin abrir una calculadora de caracteres en otra pestaña.",
      },
      multiClick: {
        title: "Multiclick",
        short: "Clica el mismo elemento varias veces, en el intervalo que definas.",
        details: "Selecciona visualmente un elemento, elige de 2 a 100 clics y el intervalo entre ellos, útil para probar debounce, doble envío y comportamiento bajo clics repetidos sin clicar manualmente.",
      },
      inputLab: {
        title: "Validador de campos",
        short: "Prueba un campo con texto, número, Unicode y exceso de caracteres.",
        details: "Ejecuta un kit de validación (vacío, texto, número, caracteres especiales, Unicode, límite excedido) en un input seleccionado, sin enviar el formulario, y restaura el valor original al final.",
      },
      fakerFill: {
        title: "Autorrelleno",
        short: "Rellena la página o un formulario con datos sintéticos realistas.",
        details: "Rellena automáticamente nombre, correo, dirección y otros campos comunes con datos ficticios plausibles, siempre saltando contraseña, tarjeta, CVV, token y secreto.",
      },
      qrCode: {
        title: "Código QR",
        short: "Genera y descarga un QR offline para la URL actual o una URL guardada.",
        details: "Genera el código QR de la pestaña actual o de una URL del workspace y descarga el PNG al instante, útil para abrir rápidamente el mismo entorno en el celular sin escribir la dirección a mano. Query y hash se eliminan por seguridad, salvo confirmación explícita.",
      },
      clearSiteData: {
        title: "Limpiar caché y cookies del sitio",
        short: "Limpia caché, cookies y almacenamiento solo del sitio probado, sin afectar la extensión.",
        details: "Un clic limpia caché, cookies, localStorage y similares solo del origen de la pestaña actual y recarga la página, útil para probar el flujo de primer acceso o expiración de sesión sin abrir una pestaña de incógnito. Tus cuentas, macros y configuraciones guardadas en la extensión no se ven afectadas.",
      },
      macroStudio: {
        title: "Macros",
        short: "Graba una secuencia de acciones y repítela cuando quieras.",
        details: "Graba clic, escritura, selección, checkbox y tecla mientras navegas normalmente; revisa el flujo en modo Vibe Code (arrastrar y soltar), guárdalo, fíjalo en el menú para reejecutarlo con un clic, y usa Coder para copiar la misma secuencia como una prueba Playwright real.",
      },
      stepsRecorder: {
        title: "Grabador de pasos",
        short: "Documenta el recorrido de prueba en pasos numerados o Gherkin.",
        details: "Registra pantalla actual, clics, clic derecho, escritura, selección y envío; permite editar o crear pasos manualmente, agregar el resultado esperado y exportar un CSV seguro. Funciona solo o junto con MP4/GIF, desde Smoke Test.",
      },
      keyView: {
        title: "Key View",
        short: "Muestra en pantalla los atajos de teclado y clics del mouse en tiempo real.",
        details: "Muestra combinaciones de teclado (ej.: Ctrl+V) como teclas con efecto 3D que desaparecen solas, un modo Typing que acumula lo escrito hasta que lo limpies, y un indicador visual de clic izquierdo/derecho/central y scroll, ideal para grabaciones y demostraciones.",
      },
      elementCapture: {
        title: "Capturar Elementos",
        short: "Exporta un CSV con todos los elementos interactivos de la página, listos para automatización.",
        details: "Escanea la página actual y genera un CSV con tag, tipo, name, id, selector CSS único, XPath, texto/label visible y placeholder de cada elemento interactivo (enlaces, botones, inputs, selects), listo para acelerar la creación de pruebas de automatización. Ningún valor escrito se exporta; los campos sensibles (contraseña, tarjeta, token) se marcan, nunca se capturan.",
      },
      testAccounts: {
        title: "Cuentas de prueba",
        short: "Credenciales sandbox por entorno, siempre enmascaradas.",
        details: "Guarda usuario y contraseña de prueba vinculados al entorno activo, enmascarados en la barra y nunca incluidos en la exportación.",
      },
      paymentMethods: {
        title: "Métodos de pago",
        short: "Tarjetas de prueba sandbox, filtradas por el entorno actual.",
        details: "Mantiene números de tarjeta de prueba organizados por entorno y enmascarados en la barra, listos para copiar al probar un checkout.",
      },
      resources: {
        title: "Recursos y enlaces",
        short: "Atajos a documentación y herramientas del proyecto, directo en el menú.",
        details: "Guarda enlaces útiles (documentación, board, entorno de staging) asociados al entorno activo, con URL validada antes de abrir.",
      },
    },
  },
  tutorials: {
    title: "Mira cómo funciona antes de instalar",
    lead: "Grabaciones reales de la extensión, sin montaje. Elige una herramienta de la lista.",
    chaptersLabel: "Elige el video",
    mediaNote: "Grabaciones sin audio. El texto bajo el video describe lo que ocurre en pantalla.",
    durationLabel: (time) => `duración ${time}`,
  },
  pricing: {
    title: "Empieza gratis, suscríbete cuando tenga sentido",
    lead: "Solo creas una cuenta cuando decidas continuar. Cancela cuando quieras.",
    voucherPlaceholder: "Código del voucher",
    voucherApply: "Aplicar",
    voucherErrorEmpty: "Escribe un código de voucher.",
    voucherErrorInvalid: "Voucher inválido, expirado o agotado. Revisa el código.",
    voucherAlreadyRedeemed: "Este voucher ya se canjeó en esta cuenta.",
    voucherPlanMismatch: "Este voucher es para otro plan. Elige el plan indicado abajo.",
    voucherCurrencyMismatch: "Este voucher de monto fijo solo vale para pagos en reales. Cambia la moneda a R$ o usa otro voucher.",
    currencyNotAvailable: "Este plan no se puede pagar en esta moneda ahora. Elige otra moneda.",
    currencyLabel: "Moneda",
    currencyNames: { brl: "Real brasileño", usd: "Dólar estadounidense", eur: "Euro" },
    voucherPreviewBadge: "Voucher válido",
    voucherPreviewLifetime: "Acceso vitalicio al plan {plan}.",
    voucherPreviewDays: "{days} días gratis en el plan {plan}.",
    voucherPreviewDiscount: "{value} de descuento en el plan {plan}.",
    recommendedBadge: "Mejor relación calidad-precio",
    perMonth: "por mes",
    perYear: "por año",
    billingMonthly: "Mensual",
    billingYearly: "Anual",
    billingYearlySavings: "ahorra hasta {percent}%",
    free: "Gratis",
    freeNote: "Gratis por 30 días, luego elige un plan",
    ctaFree: "Empezar gratis",
    ctaPaid: "Suscribirse",
    ctaLifetime: "Activar acceso vitalicio",
    ctaDaysVoucher: "{days} días gratis",
    ctaDiscount: "Suscribirse con descuento",
    checkoutPending: "Pago recibido. Estamos confirmando tu acceso.",
    accountTitle: "Tu cuenta",
    accountLead: "Accede a tus planes, vouchers y extensión con el mismo correo.",
    emailLabel: "Correo",
    passwordLabel: "Contraseña (mínimo 8 caracteres)",
    emailRequired: "Introduce tu correo.",
    emailInvalid: "Introduce un correo válido.",
    passwordTooShort: "La contraseña debe tener al menos 8 caracteres.",
    signIn: "Entrar",
    signUp: "Crear cuenta",
    signOut: "Salir",
    signedInAs: "Conectado como",
    acceptTerms: "He leído y acepto la Política de Privacidad para crear mi cuenta.",
    privacyLink: "Leer la política",
    authRequired: "Entra o crea tu cuenta antes de elegir un plan.",
    confirmationSent: "Revisa tu correo y confirma la cuenta antes de entrar.",
    emailLink: "Recibir enlace de acceso por correo",
    emailLinkSent: "Si la cuenta está registrada, el enlace de acceso llegará a tu correo.",
    invalidCredentials: "Correo o contraseña incorrectos. También puedes recibir un enlace de acceso.",
    signupFailed: "No fue posible crear la cuenta. Revisa los datos o intenta entrar.",
    termsRequired: "Acepta la Política de Privacidad para crear tu cuenta.",
    closeModal: "Cerrar",
    configUnavailable: "El acceso no está disponible temporalmente. Inténtalo de nuevo en unos instantes.",
    rateLimited: "Demasiados intentos en poco tiempo. Espera unos minutos y vuelve a intentarlo.",
    pricingUnavailable: "No fue posible cargar los precios oficiales ahora.",
    retryPricing: "Volver a cargar",
    loadingPrices: "Cargando precios oficiales…",
    accessActive: "Acceso activo",
    accessPermanent: "sin fecha de expiración",
    accessExpires: "válido hasta",
    installExtension: "Instalar extensión oficial",
    installFabLabel: "Instalar",
    downloadExtensionZip: "Descargar extensión (.zip)",
    downloadExtensionHint: "¿No quieres esperar la revisión de la Chrome Web Store? Descarga el paquete, abre chrome://extensions, activa el Modo de desarrollador y haz clic en \"Cargar descomprimida\".",
    packageVersionLine: "Versión del paquete: v{version}",
    storeLiveVersionLine: "Chrome Web Store: v{version}",
    storeReviewPendingNotice: "Próximamente en la Chrome Web Store: en revisión de Google.",
    storeStatusLoading: "Consultando la versión disponible en Chrome Web Store…",
    storeStatusUnavailable: "No fue posible confirmar ahora la versión disponible en Chrome Web Store.",
    storeOutdatedToastTitle: "¿La versión en la Chrome Web Store está desactualizada?",
    paymentProcessing: "Pago recibido. Estamos confirmando tu acceso.",
    paymentCanceled: "Checkout cancelado. No se liberó ningún acceso.",
    checkoutFailed: "No fue posible completar esta etapa. Revisa los datos e inténtalo de nuevo.",
    working: "Espera…",
    forgotPassword: "Olvidé mi contraseña",
    forgotPasswordEmailRequired: "Escribe tu correo arriba para recibir el enlace de restablecimiento.",
    forgotPasswordSent: "Enviamos un enlace para restablecer tu contraseña. Revisa tu correo.",
    forgotPasswordFailed: "No fue posible enviar el enlace ahora. Inténtalo de nuevo en un momento.",
    alreadySubscribed: "Ya tienes una suscripción activa. Para cambiar de plan, contacta con soporte.",
    currentPlanBadge: "Tu plan actual",
    currentPlanCta: "Plan actual",
    unavailableWhileSubscribed: "No disponible: suscripción activa",
    nextRenewalOn: "Se renueva el {date}",
    cancelAccessCta: "Cancelar",
    cancelConfirmTitle: "¿Cancelar tu plan?",
    cancelConfirmBodySubscription: "Si el último pago fue hace hasta 7 días (14 en la UE) y es tu primer reembolso, recibes el dinero de vuelta y el acceso termina ahora. Si no, mantienes el acceso hasta el {date} y luego vuelves al plan gratuito.",
    cancelConfirmBodyImmediate: "Tu acceso a este plan terminará ahora y tu cuenta vuelve al plan gratuito.",
    cancelConfirmYes: "Sí, cancelar",
    cancelConfirmBack: "Volver",
    cancelScheduled: "Cancelación programada. Tu acceso continúa hasta el {date}.",
    cancelImmediate: "Acceso cancelado. Volviste al plan gratuito.",
    cancelRefunded: "Suscripción cancelada dentro del plazo de desistimiento. El reembolso total se hizo en la misma tarjeta y aparece en hasta 10 días hábiles.",
    cancelUnavailable: "No fue posible cancelar ahora. Inténtalo de nuevo en unos instantes.",
    voucherChecking: "Verificando el voucher…",
    voucherNextStepGuest: "Aún no canjeado. Haz clic abajo y crea tu cuenta (o entra) para activarlo.",
    voucherNextStepSignedIn: "Aún no canjeado. Haz clic abajo para activarlo.",
    voucherDomainOnly: "Exclusivo para correos {domains}.",
    voucherDomainMismatch: "Entraste como {email}. Este voucher solo vale para correos {domains}.",
    voucherDomainNotAllowed: "Este voucher es exclusivo para correos {domains}. Entra con un correo de ese dominio.",
    voucherDomainNotAllowedGeneric: "Este voucher es exclusivo para correos de un dominio específico. Entra con un correo de ese dominio.",
    voucherDomainSignupHint: "Usa un correo {domains}.",
    voucherCheckFailed: "No fue posible verificar el voucher ahora. Revisa tu conexión e inténtalo de nuevo.",
    voucherClear: "Quitar voucher",
    authRequiredWithVoucher: "Entra o crea tu cuenta para canjear el voucher {code} en el plan {plan}.",
    confirmationSentWithVoucher: "Enviamos un enlace a {email}. Ábrelo en este mismo navegador: el voucher {code} se canjeará solo en el plan {plan}.",
    confirmationSentWithPlan: "Enviamos un enlace a {email}. Ábrelo en este mismo navegador: el plan {plan} se activará solo.",
    emailLinkSentWithVoucher: "Si la cuenta existe, enviamos un enlace a {email}. Ábrelo en este mismo navegador: el voucher {code} se canjeará solo en el plan {plan}.",
    emailLinkSentWithPlan: "Si la cuenta existe, enviamos un enlace a {email}. Ábrelo en este mismo navegador: el plan {plan} se activará solo.",
    resumeWorking: "Cuenta conectada. Aplicando el voucher {code} en el plan {plan}…",
    resumeWorkingNoVoucher: "Cuenta conectada. Activando el plan {plan}…",
    resumeFailed: "No pudimos completarlo automáticamente.",
    resumeExpired: "El voucher {code} estuvo guardado más de 24 horas. Revisa el código abajo y haz clic en el plan de nuevo para canjearlo.",
    resumeOtherAccount: "El voucher {code} se había guardado para otro correo. Revisa el código abajo y haz clic en el plan si quieres canjearlo en esta cuenta.",
    accountConfirmedNoIntent: "Correo confirmado y cuenta conectada. Si aplicaste un voucher en otro navegador o dispositivo, escribe el código de nuevo abajo y elige el plan.",
    authLinkError: "El enlace del correo expiró o ya se usó. Entra con correo y contraseña o pide un nuevo enlace de acceso en \"Entrar\".",
    accessReadyTitle: "Tu acceso está activo",
    voucherRedeemedTitle: "¡Voucher canjeado! Tu acceso está activo",
    accessReadyPlan: "Plan {plan}",
    accessReadyNextStep: "Siguiente paso: instala la extensión en Chrome y entra en ella con este mismo correo.",
    installFromStore: "Instalar desde la Chrome Web Store",
    redirectingToCheckout: "Abriendo el pago seguro…",
    voucherNextStepAnyPlan: "Aún no aplicado. Elige un plan abajo para ir al pago con el descuento.",
    voucherPreviewDiscountAnyPlan: "{value} de descuento en cualquier plan.",
    voucherDomainSignupMismatch: "Con este correo el voucher {code} no se canjeará. Usa un correo {domains}.",
    switchAccount: "Cambiar de cuenta",
    checkEmailTitle: "Revisa tu correo",
    awaitingEmailReminder: "Falta confirmar tu correo. Abre el enlace que enviamos a {email} en este navegador. El voucher {code} se canjeará solo.",
    awaitingEmailReminderPlan: "Falta confirmar tu correo. Abre el enlace que enviamos a {email} en este navegador. El plan {plan} se activará solo.",
    accessLoadFailedAfterGrant: "Voucher canjeado. No pudimos cargar el botón de instalar ahora. Recarga la página.",
    reloadPage: "Recargar",
    accountLinkedNoIntent: "Entraste por el enlace del correo. Si aplicaste un voucher en otro navegador o dispositivo, escribe el código de nuevo abajo y elige el plan.",
    plans: {
      "smoke-test": {
        name: "Smoke Test",
        tagline: "Para probar si la idea funciona para ti",
        features: [
          "Toolbar completa en cualquier sitio",
          "1 workspace (cliente/proyecto/producto)",
          "Evidencias básicas (captura + marcadores)",
          "Contador de caracteres y Multiclick",
          "Soporte por correo",
        ],
      },
      "regression-runner": {
        name: "Regression Runner",
        tagline: "Para quien prueba todos los días",
        features: [
          "Todo de Smoke Test",
          "Workspaces ilimitados",
          "Grabación de evidencias en video",
          "Inspectors de red + JSON Studio",
          "Validador de campos y Auto preenchimento (datos de prueba sintéticos)",
        ],
      },
      "root-cause-analyst": {
        name: "Root Cause Analyst",
        tagline: "Para equipos que investigan la causa del bug",
        features: [
          "Todo de Regression Runner",
          "Breakpoint Viewer a pantalla completa",
          "Freeze Clock + Force HTTP",
          "Macro Studio (grabación, repetición y exportación a Playwright)",
          "Capturar Elementos (CSV con CSS/XPath para automatización)",
          "Importación/exportación de workspace en equipo",
          "Soporte prioritario",
        ],
      },
      "release-manager": {
        name: "Release Manager",
        tagline: "Acceso completo, sin límites",
        features: [
          "Todo de Root Cause Analyst",
          "Key View (atajos, escritura y mouse en pantalla)",
          "Uso ilimitado en todas las funciones",
          "Múltiples equipos y workspaces compartidos",
          "Onboarding dedicado",
        ],
      },
    },
  },
  support: {
    title: "¿Encontraste un bug o tienes una idea?",
    body: "Envía captura, pasos y lo que esperabas ver. Leemos cada mensaje y las buenas ideas entran en el roadmap.",
    cta: "Enviar mensaje",
    customTitle: "¿Necesitas algo a medida?",
    customBody: "Integraciones, workspaces corporativos, SSO o informes propios. Cuéntanos qué necesita el equipo y armamos una propuesta.",
    customCta: "Hablar sobre mi proyecto",
  },
  footer: {
    colProduct: "Producto",
    colTrust: "Confianza",
    navAbout: "Acerca de",
    navPricing: "Planes",
    navSupport: "Soporte",
    navPrivacy: "Política de Privacidad",
    navIp: "Propiedad Intelectual",
    navTerms: "Términos de Uso",
    navTrust: "Permisos y seguridad",
    allRightsReserved: "Todos los derechos reservados.",
    creditPrefix: "Hecho por",
    hq: "Sede administrativa en Campinas/SP, Brasil",
    supportLabel: "Soporte",
    contactLabel: "Comercial",
    tagline: "De QA para QA. O mejor dicho, para cualquiera.",
    ctaTitle: "Empieza a probar hoy",
    ctaBody: "Instala, abre cualquier sitio y envía tu primer informe en pocos minutos.",
    colContact: "Habla con nosotros",
  },
  legal: {
    eyebrow: "Propiedad Intelectual",
    title: "Propiedad Intelectual",
    lead: "Este documento describe la titularidad y los derechos relacionados con QA Toolbar Sandbox.",
    ownershipTitle: "Titularidad",
    ownershipBody: "QA Toolbar Sandbox, incluyendo su código fuente, arquitectura, documentación, interfaces, textos, identidad visual y funcionalidades originales, fue creada por Matheus Alves Bonotto Santos, protegida por la legislación brasileña aplicable a derechos de autor y programas de computador (Ley nº 9.609/1998 y Ley nº 9.610/1998).",
    usageTitle: "Uso autorizado y restricciones",
    usageBody: "El uso de QA Toolbar Sandbox se rige por los Términos de Uso del producto. Salvo autorización expresa, está prohibida la copia, redistribución, reventa, sublicenciamiento, ingeniería inversa más allá de lo permitido por ley, o la creación de un producto derivado a partir del código fuente o la identidad visual de QA Toolbar Sandbox.",
    registrationTitle: "Registro de programa de computador",
    thirdPartyTitle: "Contenido de terceros",
    thirdPartyIntro: "Tecnologías utilizadas en el producto, organizadas por finalidad y titularidad.",
    thirdPartyItems: [
      { name: "React y React DOM", purpose: "Interfaz de la Landing Page y del Admin.", license: "Meta · MIT" },
      { name: "Supabase JS", purpose: "Autenticación y comunicación segura con los datos de la cuenta.", license: "Supabase · MIT" },
      { name: "Stripe", purpose: "Checkout y procesamiento de pagos.", license: "Servicio externo · términos propios" },
      { name: "Bootstrap Icons y fuentes abiertas", purpose: "Iconos de la interfaz y las fuentes Bricolage Grotesque, Inter Tight y JetBrains Mono de la Landing Page.", license: "MIT · SIL Open Font License 1.1" },
      { name: "Vite y TypeScript", purpose: "Build, tipado y desarrollo del frontend.", license: "Open source · MIT / Apache-2.0" },
      { name: "Vitest, Playwright y Archiver", purpose: "Pruebas, automatización y empaquetado.", license: "Open source · licencias permisivas" },
    ],
    thirdPartyBody: "QA Toolbar Sandbox utiliza componentes gratuitos y disponibles públicamente, principalmente React y React DOM (interfaz), React Router (navegación), Supabase JS (autenticación y datos), Bootstrap Icons (íconos), además de Vite, TypeScript, Vitest, Playwright y Archiver para desarrollo, pruebas y empaquetado. Son proyectos open source con licencias permisivas, principalmente MIT o Apache-2.0. Gratuito y público no significa dominio público: cada componente, marca y autoría pertenece a sus titulares y está sujeto a su licencia original. La extensión utiliza fuentes del sistema operativo. La Landing Page usa las fuentes abiertas Bricolage Grotesque, Inter Tight y JetBrains Mono (SIL Open Font License 1.1), servidas por el propio sitio, sin llamar a servicios de fuentes externos. Google Chrome, Chrome Web Store, GitHub, Supabase y Stripe pertenecen a sus respectivos titulares y se rigen por sus propios términos. QA Toolbar Sandbox reconoce y agradece sus contribuciones; este crédito no implica patrocinio, asociación ni respaldo.",
    contactTitle: "Contacto legal",
    contactBody: "Dudas sobre propiedad intelectual, licenciamiento o denuncias de uso no autorizado pueden enviarse a suporte@squidev.com.br.",
    languageNote: "La versión en portugués prevalecerá en caso de divergencia de interpretación relacionada con el registro brasileño.",
    statusLoading: "Consultando el estado público del registro…",
    statusUnavailable: "El estado público del registro no está disponible temporalmente. No se presumirá ningún número ni situación; inténtalo de nuevo más tarde.",
    status: {
      preparation: {
        title: "Registro de software en preparación",
        body: "El proceso de registro de programa de computador de {software} está siendo preparado ante el INPI (Brasil).",
      },
      payment_pending: {
        title: "Registro de software en curso",
        body: "El proceso de registro de programa de computador de {software} está en curso ante el Instituto Nacional da Propriedade Industrial (INPI, Brasil).",
      },
      protocolled: {
        title: "Solicitud protocolada en el INPI",
        body: "La solicitud de registro de programa de computador de {software} fue protocolada en el INPI bajo el proceso nº {process}, el {date}.",
      },
      registered: {
        title: "Programa de computador registrado en el INPI",
        body: "{software} es un programa de computador registrado en el INPI bajo el nº {number}, concedido el {date}. Titular: {holder}.",
        disclaimer: "El registro se refiere a la protección jurídica del programa de computador y no representa certificación, homologación o aprobación técnica por parte del INPI.",
      },
    },
  },
  terms: {
    eyebrow: "Términos de Uso",
    title: "Términos de uso de QA Toolbar Sandbox",
    lead: "Las reglas de uso de la extensión y de la suscripción, en lenguaje directo.",
    effectiveDate: "Versión 1, vigente desde el 17 de noviembre de 2026.",
    sections: [
      { title: "1. Proveedor", body: "QA Toolbar Sandbox es ofrecido por Matheus Bonotto, CNPJ 54.708.257/0001-21. Atención: suporte@squidev.com.br, respuesta en hasta 5 días hábiles." },
      { title: "2. El servicio", body: "Extensión de Chrome con herramientas para pruebas de software. Ayuda al trabajo de QA, pero no garantiza que tu producto quede libre de defectos." },
      { title: "3. Planes, precio y renovación", body: "El precio, la periodicidad y lo que incluye cada plan se muestran antes de la compra. La suscripción se renueva automáticamente al final de cada período hasta que la canceles. Los reajustes se avisan con 30 días y puedes cancelar antes." },
      { title: "4. Cancelación", body: "Cancela cuando quieras en Mi cuenta. El acceso sigue hasta el final del período pagado, sin nuevos cobros." },
      { title: "5. Desistimiento y reembolso", body: "Puedes desistir en hasta 7 días de la contratación o la renovación (14 días para consumidores de la UE), con reembolso total, cancelando en Mi cuenta o escribiendo a suporte@squidev.com.br. El reembolso automático vale una vez por cuenta, correo y tarjeta; los pedidos repetidos o con disputa abierta los revisa el soporte. Después, cancelar solo detiene los próximos cobros." },
      { title: "6. Uso aceptable", body: "Usa la extensión solo en sistemas que tengas autorización para probar. Está prohibido usarla para invadir, defraudar, recopilar datos de terceros sin base legal, hacer ingeniería inversa o revender el acceso." },
      { title: "7. Cuenta y vouchers", body: "Cuidas tu contraseña y el acceso a tu cuenta. Vouchers y premios son personales, sin valor en dinero, y pueden anularse por abuso." },
      { title: "8. Responsabilidad", body: "Los consumidores conservan todos sus derechos legales. Para empresas, la responsabilidad se limita a lo pagado en los últimos 12 meses, salvo dolo o culpa grave." },
      { title: "9. Suspensión y cierre", body: "Podemos suspender el acceso por uso ilícito o falta de pago, siempre con aviso. Si cerramos el servicio, avisamos con 30 días." },
      { title: "10. Ley y jurisdicción", body: "Ley brasileña. Consumidores: jurisdicción de su domicilio; en la UE, sin perjuicio de las normas de su país. Empresas: tribunales de la sede del proveedor. Los cambios se avisan antes de entrar en vigor." },
    ],
    checkoutNote: "Suscripción con renovación automática. Cancela cuando quieras. Desistimiento en 7 días (14 en la UE) con reembolso total.",
  },
  privacy: {
    back: "Volver a la página de inicio",
    eyebrow: "Política de Privacidad",
    title: "Qué le pide QA Toolbar Sandbox a tu navegador",
    lead: "Esta página explica, en lenguaje directo y completo, qué permisos solicita la extensión, qué datos recopilamos, cómo los procesamos, dónde se almacenan y con quién (si acaso) se comparten.",
    effectiveDate: "Versión 2, vigente desde el 17 de noviembre de 2026.",
    permissionsTitle: "Permisos solicitados",
    permissions: [
      { name: "storage", reason: "Guardar tu workspace (clientes, proyectos, productos, entornos) localmente en el navegador, sin enviarlo a servidores externos." },
      { name: "scripting", reason: "Inyectar la barra de QA y las herramientas de prueba en la página que estás visitando, bajo tu orden." },
      { name: "tabs", reason: "Saber en qué pestaña debe aparecer la barra y capturar capturas de pantalla de la pestaña activa cuando activas el botón de evidencia." },
      { name: "host_permissions (todos los sitios)", reason: "Permitir que uses la extensión en cualquier sitio por defecto. Puedes restringir esto en la configuración de la extensión." },
      { name: "contextMenus", reason: "Agregar opciones al menú del botón derecho del mouse (ej.: \"Revelar test-id, selector y XPath\", \"Rellenar con dato falso\") para acceso rápido a las herramientas sin abrir la barra." },
      { name: "alarms", reason: "Programar un nuevo intento de verificación de acceso/suscripción cuando la red falla temporalmente, sin mantener la extensión siempre activa en segundo plano." },
      { name: "declarativeNetRequestWithHostAccess", reason: "Se usa solo en el Breakpoint Viewer, para que la vista de celular reciba el identificador de navegador de un celular y el sitio muestre la versión móvil. Aplica únicamente a esa vista, dentro de la pestaña del viewer, y se deshace al cerrarlo. No lee ni modifica otras páginas, pestañas o solicitudes, y no genera un aviso nuevo en la instalación." },
      { name: "externally_connectable (qatoolbarsandbox.web.app)", reason: "Permitir que la landing page oficial entregue tu sesión de inicio de sesión a la extensión cuando entras por el sitio, sin reenviar tu contraseña." },
    ],
    dataCategoriesTitle: "Categorías de datos tratados",
    dataCategoriesBody: "Identificación personal: correo usado para crear y acceder a la cuenta. Autenticación: contraseña durante el inicio de sesión, token de sesión y credenciales exclusivamente sandbox que el usuario guarda en el workspace local. Información financiera: estado de la suscripción y medios de pago exclusivamente sandbox guardados localmente; los datos reales de tarjeta se introducen directamente en Stripe. Historial y recursos web: URL, título, dominio y solicitudes de la página actual cuando una herramienta visible los necesita. Actividad del usuario: clics, teclas, mouse y desplazamiento solo mientras el usuario activa grabación, inspección, Key View o una herramienta equivalente. Contenido del sitio: textos, elementos HTML, enlaces, imágenes, respuestas de API y capturas seleccionados por el usuario para probar o producir evidencias. No recopilamos datos de salud, ubicación precisa ni comunicaciones personales.",
    collectionTitle: "1. Recopilación de datos",
    collectionBody: "Para cumplir su propósito de herramienta de QA, la extensión procesa, siempre localmente, en tu navegador, y nunca enviado a nuestros servidores- la actividad que generas en las páginas que estás probando (clics, teclas escritas, posición del mouse, solicitudes de red observadas) y el contenido de esas páginas (textos, elementos de la estructura HTML, capturas de pantalla, respuestas de API) justo cuando activas una herramienta como Click Spy, Key View, Captura de Elementos, Inspectors o Captura de pantalla. Ese procesamiento local es el propósito central del producto: ayudarte a observar y documentar el comportamiento de sitios que tú mismo estás probando. Por separado, para autenticación y facturación, recopilamos y enviamos a nuestros servidores solo: correo y contraseña al crear cuenta o iniciar sesión (la contraseña nunca se almacena en texto plano, se procesa con hashing por el servicio de autenticación de Supabase antes de cualquier almacenamiento); datos de pago (tarjeta, etc.) ingresados directamente en la página segura de Stripe, que nunca pasan por nuestros servidores ni por la extensión; el código de un voucher, si aplicas uno; y, si participas voluntariamente en una campaña de referidos, el enlace público y el feedback enviados. El resto del contenido de tu workspace -clientes, proyectos, productos, entornos, cuentas de prueba, macros- también queda solo en tu navegador. Excepción, Multi Tester: cuando creas o entras en una sala, enviamos a nuestro servidor (Supabase Realtime) tu apodo, tu color, la URL de la página, la posición del cursor, los clics compartidos, el chat y las acciones propuestas, que quedan visibles para los participantes de la sala.",
    processingTitle: "2. Procesamiento",
    processingBody: "Tu inicio de sesión es procesado por las funciones de autenticación de Supabase, que verifican correo/contraseña y devuelven un token de sesión temporal. La extensión consulta periódicamente (cada pocos minutos, con caché local) si tu suscripción está activa, para saber qué herramientas habilitar, esa verificación usa solo el token de sesión, nunca tu correo o contraseña de nuevo. Los pagos son procesados enteramente por Stripe; solo recibimos de vuelta el estado del cobro (activo, atrasado, cancelado), nunca el número de tarjeta. Las capturas de pantalla y evidencias se capturan localmente en el navegador y se descargan directo a tu computadora, no pasan por ningún servidor nuestro.",
    storageTitle: "3. Almacenamiento",
    storageBody: "El workspace, las macros, las credenciales de cuentas de prueba y los medios de pago sandbox se guardan solo en chrome.storage.local, vinculados a tu perfil de Chrome. Las capturas y demás evidencias se generan localmente y se descargan en el destino elegido por el navegador; nuestro servidor no las almacena. Una copia local de la sesión y del estado del plan también queda en chrome.storage.local. El correo, el hash de contraseña, los datos de suscripción, vouchers y participaciones voluntarias en campañas quedan en Supabase. Los datos reales de pago permanecen exclusivamente en Stripe.",
    sharingTitle: "4. Compartición con terceros",
    sharingBody: "Nunca vendemos, alquilamos ni compartimos tus datos con anunciantes, corredores de datos o para publicidad o rastreo. Supabase recibe correo, credenciales de autenticación, sesión, suscripción, vouchers y datos de campañas para autenticar la cuenta y operar el backend. Stripe recibe directamente datos reales de pago, correo e información necesaria para checkout, suscripciones, reembolsos y prevención de fraude. Resend recibe el correo y el contenido operativo necesario para enviar confirmaciones, recuperación de contraseña, códigos de seguridad y avisos de pago. Google Firebase Hosting aloja el sitio público y puede procesar datos técnicos de conexión, como dirección IP y registros HTTP. Estos proveedores están en EE. UU.; la transferencia internacional se basa en cláusulas contractuales tipo (RGPD art. 46). También podemos compartir el mínimo necesario por obligación legal, fraude o seguridad. Contenido de páginas probadas, capturas, credenciales sandbox y medios de pago sandbox no se comparten con estos proveedores.",
    retentionTitle: "5. Retención de datos",
    retentionBody: "Mientras tu cuenta esté activa, conservamos el correo y los datos de suscripción para prestar el servicio. Registros fiscales y de pago: 5 años. Registros de acceso: 6 meses (Marco Civil de Internet de Brasil, art. 15). Contadores de límite de uso (con la IP en hash, nunca la IP pura): hasta 24 horas. Chat y votos del Multi Tester: guardados hasta que elimines la cuenta. Al eliminar tu cuenta en \"Mi cuenta\", cancelamos cualquier suscripción activa y borramos tus datos personales, conservando solo lo que exige la ley por el plazo indicado. El contenido de tu workspace puede borrarse en cualquier momento en la propia extensión.",
    rightsTitle: "6. Tus derechos",
    rightsBody: "Puedes acceder, corregir, exportar o eliminar tus datos en cualquier momento en \"Mi cuenta\", o pedirlo por correo a suporte@squidev.com.br. Bases legales: ejecución del contrato (cuenta, suscripción y Multi Tester), cumplimiento de obligación legal (registros fiscales y de acceso) e interés legítimo (seguridad, prevención de fraude y límites de uso). Puedes reclamar ante la ANPD de Brasil o, en la Unión Europea, ante la autoridad de protección de datos de tu país.",
    securityTitle: "7. Seguridad",
    securityBody: "Toda transmisión entre la extensión, la landing page, Supabase y Stripe usa HTTPS. Las contraseñas reales no se registran ni se almacenan en texto plano. Los tokens de sesión permanecen en el almacenamiento local de la extensión y solo se envían a endpoints autenticados. Los campos sensibles se muestran enmascarados, y capturas, contenido de páginas, credenciales sandbox y medios de pago sandbox no se envían a nuestros servidores. La extensión no ejecuta JavaScript ni WebAssembly remoto.",
    limitedUseTitle: "8. Uso Limitado: Chrome Web Store",
    limitedUseBody: "El uso y la transferencia de información recibida por QA Toolbar Sandbox cumplen la Política de Datos del Usuario de Chrome Web Store, incluidos los requisitos de Uso Limitado. Usamos los datos solo para ofrecer o mejorar las herramientas de QA solicitadas, autenticar la cuenta, verificar el acceso contratado, procesar pagos y cumplir obligaciones legales y de seguridad. No vendemos datos, no los usamos para publicidad personalizada, perfiles comerciales, evaluación crediticia o préstamos, y no permitimos lectura humana salvo con consentimiento específico, por seguridad o por obligación legal.",
    contactTitle: "Contacto",
    contactBody: "Responsable: Matheus Bonotto, CNPJ 54.708.257/0001-21. Delegado y atención: suporte@squidev.com.br. Respondemos en hasta 15 días.",
  },
  trust: {
    back: "Volver",
    title: "Qué accede la extensión y qué pasa con tus datos",
    lead: "Sin letra pequeña: cada permiso tiene un motivo y una herramienta visible detrás.",
    factsTitle: "En resumen",
    facts: [
      { title: "Lo que queda en tu navegador", body: "Workspace, cuentas de prueba, macros, capturas y grabaciones. Nada de eso se nos envía." },
      { title: "Lo que nos llega", body: "Tu correo, el estado del plan y los vouchers. Si participas, también la campaña de puntos y lo que compartas en una sala del Multi Testador." },
      { title: "Quién procesa el pago", body: "Stripe. El número de la tarjeta nunca pasa por nosotros ni por la extensión: solo recibimos si la suscripción está activa." },
      { title: "Cómo borrarlo todo", body: "En Mi cuenta, eliminar la cuenta cancela la suscripción y borra tus datos personales. Solo quedan los registros fiscales que la ley obliga a guardar." },
    ],
    architectureEyebrow: "Cómo circulan los datos",
    architectureTitle: "Tres aplicaciones, un servicio de cuenta, ninguna sorpresa",
    architectureLead: "La landing, el panel administrativo y la extensión hablan con el mismo servicio de cuenta.",
    architectureFootnote: "No existe un servidor intermedio oculto.",
    permissionsAnchorTitle: "Cada permiso y su motivo",
    simpleExplanationBody: "Algunas herramientas necesitan leer la página abierta para encontrar elementos, capturar evidencia o ver solicitudes. El aviso de Chrome muestra el acceso máximo permitido; la extensión solo lo usa cuando activas la herramienta.",
    securityAnchorTitle: "Cómo protegemos tus datos",
    securityPoints: [
      "Toda comunicación entre la extensión, el sitio y los servicios de cuenta y pago usa HTTPS.",
      "Las contraseñas no se guardan en texto plano ni aparecen en registros.",
      "Los campos sensibles aparecen enmascarados en la barra.",
      "Capturas, contenido de las páginas probadas y datos sandbox no salen de tu navegador.",
      "La extensión no ejecuta código descargado de internet.",
    ],
    fullPolicyLinkLabel: "Ver la política de privacidad completa",
  },
  resetPassword: {
    eyebrow: "QA Toolbar Sandbox",
    title: "Restablecer contraseña",
    lead: "Elige una nueva contraseña para tu cuenta.",
    newPasswordLabel: "Nueva contraseña",
    confirmPasswordLabel: "Repetir nueva contraseña",
    submit: "Confirmar",
    working: "Espera…",
    success: "Contraseña actualizada. Ya puedes entrar con la nueva contraseña.",
    successCta: "Volver al inicio",
    mismatch: "Las contraseñas no coinciden.",
    tooShort: "La contraseña debe tener al menos 8 caracteres.",
    invalidLink: "Este enlace de restablecimiento no es válido o expiró. Solicita uno nuevo en \"Olvidé mi contraseña\".",
    genericError: "No fue posible actualizar tu contraseña ahora. Inténtalo de nuevo.",
    backLink: "Volver al inicio",
  },
  notFound: {
    title: "Página no encontrada",
    body: "La dirección indicada no existe o fue movida.",
    back: "Volver al inicio",
  },
};

const en: Dictionary = {
  meta: {
    title: "QA Toolbar Sandbox | Manual testing with an automated edge",
    description: "Manual testing made simple: a Chrome extension to mark what worked and what broke, take screenshots, record the screen and build a report without leaving the page.",
    pageNavigation: "Page navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    languageSelector: "Language",
    languageOption: (language) => `Switch language to ${language}`,
    skipToContent: "Skip to content",
    onThisPage: "On this page",
    themeNames: { system: "system theme", light: "light theme", dark: "dark theme" },
    themeToggle: (current, next) => `Current: ${current}. Switch to ${next}`,
  },
  nav: {
    home: "Home",
    about: "About",
    semiauto: "Semi-automatic",
    features: "Tools",
    pricing: "Pricing",
    support: "Support",
    install: "Sign in",
    installGuest: "Create account and install",
    myAccount: "My account",
    navSignOut: "Sign out",
  },
  hero: {
    title: "Test any website and show what broke",
    lead: "A Chrome extension that puts a toolbar on top of the site you are testing. Mark what worked and what failed, take screenshots, record the screen and send your team a ready-made report.",
    ctaPricing: "See pricing",
    ctaPermissions: "What the extension accesses",
  },
  how: {
    title: "How it works",
    lead: "You use the site as usual. The extension notes what you saw and turns it into a report.",
    steps: [
      { title: "Install it and open the site", body: "Once the extension is installed, open the site you want to test. The blue toolbar appears at the top of the page." },
      { title: "Mark what works and what breaks", body: "Click the check in the toolbar, then the field that worked: a green marker appears. Click the X, then the broken button: the marker turns red." },
      { title: "Keep the proof", body: "Take a screenshot of the page with its markers, or record the screen. The recording time shows right in the toolbar." },
      { title: "Generate the report", body: "The extension gathers the results and the proof into a report, ready to send to whoever fixes it." },
    ],
    mock: { url: "shop-example.com/checkout", heading: "Checkout", name: "Name", email: "Email", zip: "ZIP code", pay: "Pay", tools: "Tools", reportTitle: "Test report", passItem: "Name field accepts text", failItem: "Pay button does nothing", shotName: "page_evidence.png", videoName: "Video 00:12", ready: "Ready to send" },
  },
  marquee: ["pass", "fail", "blocked", "screenshot", "video", "report"],
  simulator: {
    hint: "Switch context and use the testing tools: everything here actually works.",
    illustrationBadge: "Interactive illustration: not the real installed extension",
    client: "Client",
    project: "Project",
    product: "Product",
    environment: "Environment",
  },
  mockToolbar: {
    testStatus: "Test Status",
    testStatusTitle: "Record test status",
    pass: "Pass marker",
    fail: "Fail marker",
    note: "Text",
    shape: "Shapes",
    clearAll: "Clear",
    screenshot: "Capture screenshot",
    recordStart: "Start evidence recording",
    recordStop: "Stop recording",
    tools: "Tools",
    clickSpy: "Click Spy",
    freezeClock: "Freeze Clock",
    forceHttp: "Force HTTP",
    inspectors: "Inspectors",
    jsonStudio: "JSON Studio",
    breakpointViewer: "Breakpoint Viewer",
    simulateRequest: "Simulate request",
    newNote: "New note",
    frozenSuffix: "(frozen)",
    minimize: "Minimize",
    restore: "Show bar",
    remove: "Remove",
    edit: "Edit",
    save: "Save",
    notePlaceholder: "Write here...",
    statusPass: "Pass",
    statusFail: "Fail",
    statusBlocked: "Blocked",
    statusLimitation: "Limitation",
  },
  toast: {
    screenshotCaptured: "Screenshot captured.",
    recorded: (elapsed) => `Evidence recorded (${elapsed}).`,
    clickSpyOn: "Click Spy active: hover elements on the page.",
    clickSpyOff: "Click Spy turned off.",
    freezeOn: "Clock frozen at the current time.",
    freezeOff: "Clock resumed.",
    forceHttp: "Force HTTP simulated: the next request will return 500.",
    requestCaptured: "JSON request captured by the Inspectors.",
    statusRecorded: (label) => `Status recorded: ${label}`,
    inspectorsCount: (count) => `${count} request(s) captured so far.`,
    inspectorsEmpty: 'No requests captured yet. Click "Simulate request".',
    jsonStudio: "JSON Studio: available in the full extension.",
    breakpointViewer: "Full-screen Breakpoint Viewer: available in the full extension.",
  },
  about: {
    title: "Testing used to live in six tabs",
    lead: "The extension runs on the page itself. Test context stays on top and evidence comes out ready for the ticket.",
    beforeLabel: "Without the toolbar",
    afterLabel: "With the toolbar",
    before: [
      "A spreadsheet open just to remember the environment",
      "A screenshot pasted and marked up in another app",
      "The whole Network tab to find one response",
      "The test password lost in a shared note",
    ],
    after: [
      "Client, project and environment pinned to the top of the page",
      "A screenshot with a Pass or Fail marker on the exact spot",
      "Only the requests you filtered for that environment",
      "Masked sandbox accounts tied to the active environment",
    ],
  },
  semiauto: {
    title: "Manual testing, automated busywork",
    body: "The toolbar handles the repetitive part: context, evidence, network capture and the clock. You keep the judgement no automation replaces.",
    wordmark: "semi-auto",
  },
  features: {
    title: (count) => `${count} tools in one menu`,
    lead: "Filter by your role on the team or search by name. Open a tool to see how it works.",
    roleLabel: "Filter by role",
    roles: { all: "All", qa: "Manual QA", dev: "Dev", automation: "Automation", demo: "Demos" },
    searchLabel: "Search tools",
    searchPlaceholder: "e.g. JSON, password, mobile",
    results: (count) => (count === 1 ? "1 tool" : `${count} tools`),
    empty: (query) => `No tool matches "${query}".`,
    clearFilters: "Clear filters",
    showAll: (count) => `Show all (${count})`,
    showLess: "Show less",
    groups: {
      evidence: {
        title: "Evidence and test result",
        description: "Record what happened without leaving the page or opening another tool.",
      },
      inspection: {
        title: "Debugging and technical inspection",
        description: "See network, JSON and responsive behavior without opening DevTools.",
      },
      productivityKit: {
        title: "QA productivity kit",
        description: "Repetitive form-testing chores, solved in seconds.",
      },
      macroStudio: {
        title: "Declarative automation",
        description: "Record once, replay any time, without writing a line of code.",
      },
      stepsRecorder: {
        title: "Test documentation",
        description: "Record numbered or Gherkin steps and export expected results as CSV.",
      },
      keyView: {
        title: "Key View",
        description: "Show what you're typing and clicking on screen, live.",
      },
      elementCapture: {
        title: "Capture Elements",
        description: "Export a CSV with a CSS selector and XPath for every element on the page, for the automation team.",
      },
      sandboxData: {
        title: "Sandbox accounts and data",
        description: "Test credentials and cards on hand, never exposed by accident.",
      },
    },
    items: {
      testStatus: {
        title: "Test Status",
        short: "Mark Pass, Fail, Blocked or Limitation in one click.",
        details: "A four-state menu (Pass, Fail, Blocked, and Limitation) records the test case result right on the page, with the URL and timestamp, no copying it by hand into a spreadsheet while the context is still fresh on screen.",
      },
      passFail: {
        title: "Pass/Fail markers",
        short: "Point exactly where an element passed or failed.",
        details: "Click anywhere on the page to drop a visual pass or fail marker right there, great for pinpointing exactly which button, field or section failed before taking the evidence screenshot.",
      },
      notesShapes: {
        title: "Text and shapes",
        short: "Text annotations and highlights drawn over the page.",
        details: "Draggable text notes and highlight shapes overlay the real page, letting you document a bug with full visual context, no separate tab needed to write up the problem description. Shapes also support a blur effect besides color, as a rectangle, square, or circle.",
      },
      line: {
        title: "Line with arrow",
        short: "Draw a line pointing exactly at what matters.",
        details: "Choose Line from the Shape menu and drag between two points. Then resize it from the endpoint and choose an arrow, triangle, filled dot, hollow dot, or no endpoint, ideal for relating two elements in one piece of evidence.",
      },
      blurElements: {
        title: "Blur elements",
        short: "Hide sensitive data on screen without hiding the layout around it.",
        details: "Blur any element from the tool or context menu before capturing or recording. The history shows what is protected and lets you remove each blur individually while keeping the rest of the screen and test context visible.",
      },
      holofote: {
        title: "Spotlight Mode",
        short: "Dim the screen around the cursor to guide attention.",
        details: "Hold the Ctrl key for 2 seconds at any moment to light up a spotlight that follows the mouse, with configurable size, dimming, and blur. Handy for presentations and video demos.",
      },
      screenshot: {
        title: "Screenshot",
        short: "Instant screen capture with one click.",
        details: "Generates the screenshot evidence at the exact moment of the test, already showing markers and annotations, ready to attach to the ticket or board card.",
      },
      recording: {
        title: "Evidence recording",
        short: "Records your screen on video while you test.",
        details: "Choose seekable MP4 with audio and duration controls, or optimized GIF without audio: up to 15 seconds downloads directly; longer recordings generate a ZIP with ordered, named 15-second parts. If Chrome cannot provide real MP4, the file is correctly saved as WebM.",
      },
      inspectors: {
        title: "Endpoint Monitor",
        short: "A live list of the API responses that matter for your test.",
        details: "Captures network calls matching URL patterns you configure per environment, only what matters for your test shows up, filterable by method, status and source, without the noise of a generic browser Network tab.",
      },
      jsonStudio: {
        title: "JSON Studio",
        short: "Formats, compacts and copies JSON payloads.",
        details: "Opens any captured response already formatted and readable, with a shortcut to compact or copy it, no pasting raw JSON into an external formatter site every time you need to read an API response.",
      },
      forceHttp: {
        title: "Simulate HTTP",
        short: "Simulates error responses (400, 404, 500...) on demand.",
        details: "Forces the next network response to simulate a specific error status, to test how the screen behaves in failure scenarios without taking down the backend or waiting for a real error to happen.",
      },
      errorMonitor: {
        title: "Error Monitor",
        short: "Automatically logs the HTTP errors that happen on the page.",
        details: "Shows in real time, with a counter on the bar, every network response with an error status the page actually triggers, no setup needed, filterable by status and source, so you catch a silent failure before it becomes a bug someone else reports.",
      },
      freezeClock: {
        title: "Freeze Time",
        short: "Freezes the browser's date/time at the moment you choose.",
        details: "Pins the page's clock to a specific instant to test date-dependent rules (promotions, expiration, timezone) deterministically, without changing the whole operating system's date.",
      },
      clickSpy: {
        title: "Click Spy",
        short: "Visually highlights every clickable element under the mouse.",
        details: "Outlines any clickable element under the cursor in real time, useful for quickly mapping a component's actual clickable area before writing a test step or reporting a wrong click zone.",
      },
      breakpointViewer: {
        title: "Device Simulator",
        short: "See the same page at several screen sizes at once.",
        details: "Renders the page side by side in synced laptop and phone frames, to catch responsive layout issues without resizing the browser window or switching devices in DevTools.",
      },
      pixelPerfect: {
        title: "Ruler",
        short: "Guide lines and a smart ruler for checking pixel-perfect alignment.",
        details: "Turn it on to see guide lines (cross, horizontal, or vertical, with configurable color and thickness) following the mouse, and click anywhere to anchor a smart ruler that measures the exact distance to the cursor, fine-tunable to 1px with the scroll wheel. Inspired by PowerToys' Screen Ruler.",
      },
      languageValidator: {
        title: "Text/i18n Validator",
        short: "Compares the page's visible text against a language JSON file.",
        details: "Import a language JSON and see side by side which on-screen text matches, is missing, or differs from the official file. Re-validate after navigating an SPA without re-uploading the file, handy for catching leftover Portuguese text on a screen that should be in Spanish or English.",
      },
      characterCounter: {
        title: "Character counter",
        short: "Counts characters, words, lines and UTF-8 bytes.",
        details: "Measures the text selected on the page (or any pasted text) with and without spaces, right in the bar, no separate character-counting tab needed to validate a field limit.",
      },
      multiClick: {
        title: "Multiclick",
        short: "Clicks the same element repeatedly, at the interval you set.",
        details: "Visually select an element, choose 2 to 100 clicks and the interval between them, useful for testing debounce, double-submit and behavior under repeated clicks without clicking manually yourself.",
      },
      inputLab: {
        title: "Field Validator",
        short: "Tests a field with text, numbers, Unicode and overflow.",
        details: "Runs a validation kit (empty, text, number, special characters, Unicode, overflow) against a selected input without submitting the form, and restores the original value afterward.",
      },
      fakerFill: {
        title: "Auto Fill",
        short: "Fills the page or a form with realistic synthetic data.",
        details: "Automatically fills name, email, address and other common fields with plausible fake data, always skipping password, card, CVV, token and secret fields.",
      },
      qrCode: {
        title: "QR Code",
        short: "Generates and downloads an offline QR for the current URL or a saved one.",
        details: "Generate a QR code for the current tab or a workspace URL and download the PNG instantly, handy for quickly opening the same environment on your phone without typing the address by hand. Query string and hash are stripped for safety unless you confirm otherwise.",
      },
      clearSiteData: {
        title: "Clear site cache and cookies",
        short: "Clears cache, cookies, and storage for the tested site only, without touching the extension.",
        details: "One click clears cache, cookies, localStorage, and the like for the current tab's origin only and reloads the page, handy for testing first-access flows or session expiration without opening an incognito tab. Your accounts, macros, and settings saved in the extension are never affected.",
      },
      macroStudio: {
        title: "Macros",
        short: "Records a sequence of actions and replays it any time you want.",
        details: "Records clicks, typing, selects, checkboxes and key presses while you browse normally; review the flow in Vibe Code mode (drag and drop), save it, pin it to the menu to re-run it in one click, and use Coder to copy that same sequence as a real Playwright test, no code needed to record or replay.",
      },
      stepsRecorder: {
        title: "Step Recorder",
        short: "Documents a test journey as numbered or Gherkin steps.",
        details: "Records the current screen, clicks, right-clicks, typing, selections and submits; lets you edit or manually create steps, add expected results and export a safe CSV. It runs alone or alongside MP4/GIF, starting with Smoke Test.",
      },
      keyView: {
        title: "Key View",
        short: "Shows keyboard shortcuts and mouse clicks on screen, live.",
        details: "Displays key combos (e.g. Ctrl+V) as 3D-styled keys that fade out on their own, a Typing mode that accumulates what you type until you clear it, and a visual indicator for left/right/middle click and scroll, ideal for recordings and demos where the audience needs to see exactly what you're doing.",
      },
      elementCapture: {
        title: "Capture Elements",
        short: "Exports a CSV with every interactive element on the page, ready for automation.",
        details: "Scans the current page and generates a CSV with tag, type, name, id, unique CSS selector, XPath, visible text/label and placeholder for every interactive element (links, buttons, inputs, selects), ready to speed up automation test authoring. No typed value is ever exported; sensitive fields (password, card, token) are flagged, never captured.",
      },
      testAccounts: {
        title: "Test accounts",
        short: "Sandbox credentials per environment, always masked.",
        details: "Stores test username and password tied to the active environment, masked in the bar and never included in the export.",
      },
      paymentMethods: {
        title: "Payment methods",
        short: "Sandbox test cards, filtered by the current environment.",
        details: "Keeps test card numbers organized per environment and masked in the bar, ready to copy when testing a checkout.",
      },
      resources: {
        title: "Resources and links",
        short: "Shortcuts to project docs and tools, right in the menu.",
        details: "Stores useful links (docs, board, staging environment) tied to the active environment, with the URL validated before opening.",
      },
    },
  },
  tutorials: {
    title: "See it working before you install",
    lead: "Real recordings of the extension, no editing. Pick a tool from the list.",
    chaptersLabel: "Choose a video",
    mediaNote: "Silent recordings. The text under the video describes what happens on screen.",
    durationLabel: (time) => `length ${time}`,
  },
  pricing: {
    title: "Start free, subscribe when it makes sense",
    lead: "You only create an account when you decide to continue. Cancel any time.",
    voucherPlaceholder: "Voucher code",
    voucherApply: "Apply",
    voucherErrorEmpty: "Enter a voucher code.",
    voucherErrorInvalid: "Invalid, expired or sold-out voucher. Check the code.",
    voucherAlreadyRedeemed: "This voucher was already redeemed on this account.",
    voucherPlanMismatch: "This voucher is for a different plan. Pick the plan shown below.",
    voucherCurrencyMismatch: "This fixed-amount voucher only works when paying in Brazilian reais. Switch the currency to R$ or use another voucher.",
    currencyNotAvailable: "This plan cannot be paid in this currency right now. Pick another currency.",
    currencyLabel: "Currency",
    currencyNames: { brl: "Brazilian real", usd: "US dollar", eur: "Euro" },
    voucherPreviewBadge: "Valid voucher",
    voucherPreviewLifetime: "Lifetime access to the {plan} plan.",
    voucherPreviewDays: "{days} free days on the {plan} plan.",
    voucherPreviewDiscount: "{value} off the {plan} plan.",
    recommendedBadge: "Best value",
    perMonth: "per month",
    perYear: "per year",
    billingMonthly: "Monthly",
    billingYearly: "Yearly",
    billingYearlySavings: "save up to {percent}%",
    free: "Free",
    freeNote: "Free for 30 days, then pick a plan",
    ctaFree: "Start for free",
    ctaPaid: "Subscribe",
    ctaLifetime: "Activate lifetime access",
    ctaDaysVoucher: "{days} free days",
    ctaDiscount: "Subscribe with discount",
    checkoutPending: "Payment received. We are confirming your access.",
    accountTitle: "Your account",
    accountLead: "Access your plans, vouchers, and the extension with the same email.",
    emailLabel: "Email",
    passwordLabel: "Password (8 characters minimum)",
    emailRequired: "Enter your email.",
    emailInvalid: "Enter a valid email address.",
    passwordTooShort: "Password must be at least 8 characters.",
    signIn: "Sign in",
    signUp: "Create account",
    signOut: "Sign out",
    signedInAs: "Signed in as",
    acceptTerms: "I have read and accept the Privacy Policy to create my account.",
    privacyLink: "Read the policy",
    authRequired: "Sign in or create your account before choosing a plan.",
    confirmationSent: "Check your email and confirm the account before signing in.",
    emailLink: "Email me a sign-in link",
    emailLinkSent: "If the account is registered, the sign-in link will arrive in your email.",
    invalidCredentials: "Incorrect email or password. You can also request a sign-in link.",
    signupFailed: "The account could not be created. Check the details or try signing in.",
    termsRequired: "Accept the Privacy Policy to create your account.",
    closeModal: "Close",
    configUnavailable: "Access is temporarily unavailable. Try again in a moment.",
    rateLimited: "Too many attempts in a short time. Wait a few minutes and try again.",
    pricingUnavailable: "Official prices could not be loaded right now.",
    retryPricing: "Try loading again",
    loadingPrices: "Loading official prices…",
    accessActive: "Active access",
    accessPermanent: "no expiration date",
    accessExpires: "valid until",
    installExtension: "Install official extension",
    installFabLabel: "Install",
    downloadExtensionZip: "Download extension (.zip)",
    downloadExtensionHint: "Don't want to wait for Chrome Web Store review? Download the package, open chrome://extensions, enable Developer mode and click \"Load unpacked\".",
    packageVersionLine: "Package version: v{version}",
    storeLiveVersionLine: "Chrome Web Store: v{version}",
    storeReviewPendingNotice: "Coming soon to the Chrome Web Store: pending Google review.",
    storeStatusLoading: "Checking the version available in the Chrome Web Store…",
    storeStatusUnavailable: "The version available in the Chrome Web Store could not be confirmed right now.",
    storeOutdatedToastTitle: "Is the Chrome Web Store version outdated?",
    paymentProcessing: "Payment received. We are confirming your access.",
    paymentCanceled: "Checkout canceled. No access was granted.",
    checkoutFailed: "This step could not be completed. Review the details and try again.",
    working: "Please wait…",
    forgotPassword: "Forgot my password",
    forgotPasswordEmailRequired: "Type your email above to receive the reset link.",
    forgotPasswordSent: "We sent a link to reset your password. Check your email.",
    forgotPasswordFailed: "Could not send the link right now. Try again in a moment.",
    alreadySubscribed: "You already have an active subscription. To change plans, contact support.",
    currentPlanBadge: "Your current plan",
    currentPlanCta: "Current plan",
    unavailableWhileSubscribed: "Unavailable: active subscription",
    nextRenewalOn: "Renews on {date}",
    cancelAccessCta: "Cancel",
    cancelConfirmTitle: "Cancel your plan?",
    cancelConfirmBodySubscription: "If your last payment was within 7 days (14 in the EU) and this is your first refund, you get your money back and access ends now. Otherwise you keep access until {date} and then move to the free plan.",
    cancelConfirmBodyImmediate: "Your access to this plan ends now and your account moves to the free plan.",
    cancelConfirmYes: "Yes, cancel",
    cancelConfirmBack: "Go back",
    cancelScheduled: "Cancellation scheduled. Your access continues until {date}.",
    cancelImmediate: "Access canceled. You're back on the free plan.",
    cancelRefunded: "Subscription canceled within the withdrawal period. A full refund was issued to the same card and shows up within 10 business days.",
    cancelUnavailable: "Could not cancel right now. Try again in a moment.",
    voucherChecking: "Checking the voucher…",
    voucherNextStepGuest: "Not redeemed yet. Click below and create your account (or sign in) to activate it.",
    voucherNextStepSignedIn: "Not redeemed yet. Click below to activate it.",
    voucherDomainOnly: "Only for {domains} emails.",
    voucherDomainMismatch: "You are signed in as {email}. This voucher only works for {domains} emails.",
    voucherDomainNotAllowed: "This voucher is only for {domains} emails. Sign in with an email from that domain.",
    voucherDomainNotAllowedGeneric: "This voucher is only for emails from a specific domain. Sign in with an email from that domain.",
    voucherDomainSignupHint: "Use a {domains} email.",
    voucherCheckFailed: "Could not check the voucher right now. Check your connection and try again.",
    voucherClear: "Remove voucher",
    authRequiredWithVoucher: "Sign in or create your account to redeem voucher {code} on the {plan} plan.",
    confirmationSentWithVoucher: "We sent a link to {email}. Open it in this same browser: voucher {code} will be redeemed automatically on the {plan} plan.",
    confirmationSentWithPlan: "We sent a link to {email}. Open it in this same browser: the {plan} plan will be activated automatically.",
    emailLinkSentWithVoucher: "If the account exists, we sent a link to {email}. Open it in this same browser: voucher {code} will be redeemed automatically on the {plan} plan.",
    emailLinkSentWithPlan: "If the account exists, we sent a link to {email}. Open it in this same browser: the {plan} plan will be activated automatically.",
    resumeWorking: "Account connected. Applying voucher {code} to the {plan} plan…",
    resumeWorkingNoVoucher: "Account connected. Activating the {plan} plan…",
    resumeFailed: "We could not finish this automatically.",
    resumeExpired: "Voucher {code} was saved more than 24 hours ago. Check the code below and click the plan again to redeem it.",
    resumeOtherAccount: "Voucher {code} had been saved for a different email. Check the code below and click the plan if you want to redeem it on this account.",
    accountConfirmedNoIntent: "Email confirmed and account connected. If you applied a voucher in another browser or device, type the code again below and pick the plan.",
    authLinkError: "The email link expired or was already used. Sign in with email and password, or request a new sign-in link under \"Sign in\".",
    accessReadyTitle: "Your access is active",
    voucherRedeemedTitle: "Voucher redeemed! Your access is active",
    accessReadyPlan: "{plan} plan",
    accessReadyNextStep: "Next step: install the extension in Chrome and sign in to it with this same email.",
    installFromStore: "Install from the Chrome Web Store",
    redirectingToCheckout: "Opening secure checkout…",
    voucherNextStepAnyPlan: "Not applied yet. Pick a plan below to go to checkout with the discount.",
    voucherPreviewDiscountAnyPlan: "{value} off any plan.",
    voucherDomainSignupMismatch: "With this email voucher {code} will not be redeemed. Use a {domains} email.",
    switchAccount: "Switch account",
    checkEmailTitle: "Check your email",
    awaitingEmailReminder: "One step left: confirm your email. Open the link we sent to {email} in this browser. Voucher {code} will be redeemed automatically.",
    awaitingEmailReminderPlan: "One step left: confirm your email. Open the link we sent to {email} in this browser. The {plan} plan will be activated automatically.",
    accessLoadFailedAfterGrant: "Voucher redeemed. We could not load the install button right now. Reload the page.",
    reloadPage: "Reload",
    accountLinkedNoIntent: "You signed in from the email link. If you applied a voucher in another browser or device, type the code again below and pick the plan.",
    plans: {
      "smoke-test": {
        name: "Smoke Test",
        tagline: "To see if this works for you",
        features: [
          "Full toolbar on any site",
          "1 workspace (client/project/product)",
          "Basic evidence (screenshot + markers)",
          "Character counter and Multiclick",
          "Email support",
        ],
      },
      "regression-runner": {
        name: "Regression Runner",
        tagline: "For everyday testers",
        features: [
          "Everything in Smoke Test",
          "Unlimited workspaces",
          "Video evidence recording",
          "Network Inspectors + JSON Studio",
          "Validador de campos and Auto preenchimento (synthetic test data)",
        ],
      },
      "root-cause-analyst": {
        name: "Root Cause Analyst",
        tagline: "For teams that dig into the root cause",
        features: [
          "Everything in Regression Runner",
          "Full-screen Breakpoint Viewer",
          "Freeze Clock + Force HTTP",
          "Macro Studio (record, replay and Playwright export)",
          "Capture Elements (CSV with CSS/XPath for automation)",
          "Team workspace import/export",
          "Priority support",
        ],
      },
      "release-manager": {
        name: "Release Manager",
        tagline: "Full access, no limits",
        features: [
          "Everything in Root Cause Analyst",
          "Key View (on-screen shortcuts, typing and mouse)",
          "Unlimited use of every feature",
          "Multiple teams and shared workspaces",
          "Dedicated onboarding",
        ],
      },
    },
  },
  support: {
    title: "Found a bug or have an idea?",
    body: "Send a screenshot, the steps and what you expected to see. Every message is read and good ideas go on the roadmap.",
    cta: "Send a message",
    customTitle: "Need something custom?",
    customBody: "Integrations, company workspaces, SSO or your own reports. Tell us what the team needs and we put together a proposal.",
    customCta: "Talk about my project",
  },
  footer: {
    colProduct: "Product",
    colTrust: "Trust",
    navAbout: "About",
    navPricing: "Pricing",
    navSupport: "Support",
    navPrivacy: "Privacy Policy",
    navIp: "Intellectual Property",
    navTerms: "Terms of Use",
    navTrust: "Permissions and security",
    allRightsReserved: "All rights reserved.",
    creditPrefix: "Made by",
    hq: "Head office in Campinas/SP, Brazil",
    supportLabel: "Support",
    contactLabel: "Sales",
    tagline: "By QA, for QA. Or rather, for anyone.",
    ctaTitle: "Start testing today",
    ctaBody: "Install it, open any site and send your first report in a few minutes.",
    colContact: "Talk to us",
  },
  legal: {
    eyebrow: "Intellectual Property",
    title: "Intellectual Property",
    lead: "This page describes ownership and rights related to QA Toolbar Sandbox.",
    ownershipTitle: "Ownership",
    ownershipBody: "QA Toolbar Sandbox, including its source code, architecture, documentation, interfaces, text, visual identity, and original features, was created by Matheus Alves Bonotto Santos, protected under applicable Brazilian copyright and computer program legislation (Law No. 9,609/1998 and Law No. 9,610/1998).",
    usageTitle: "Authorized use and restrictions",
    usageBody: "Use of QA Toolbar Sandbox is governed by the product's Terms of Use. Unless expressly authorized, copying, redistributing, reselling, sublicensing, reverse engineering beyond what's permitted by law, or creating a derivative product from QA Toolbar Sandbox's source code or visual identity is prohibited.",
    registrationTitle: "Computer program registration",
    thirdPartyTitle: "Third-party content",
    thirdPartyIntro: "Technologies used by the product, organized by purpose and ownership.",
    thirdPartyItems: [
      { name: "React and React DOM", purpose: "Landing Page and Admin user interface.", license: "Meta · MIT" },
      { name: "Supabase JS", purpose: "Authentication and secure account-data communication.", license: "Supabase · MIT" },
      { name: "Stripe", purpose: "Checkout and payment processing.", license: "External service · own terms" },
      { name: "Bootstrap Icons and open fonts", purpose: "Interface icons and the Bricolage Grotesque, Inter Tight and JetBrains Mono fonts on the landing page.", license: "MIT · SIL Open Font License 1.1" },
      { name: "Vite and TypeScript", purpose: "Frontend build, typing, and development.", license: "Open source · MIT / Apache-2.0" },
      { name: "Vitest, Playwright, and Archiver", purpose: "Testing, automation, and packaging.", license: "Open source · permissive licenses" },
    ],
    thirdPartyBody: "QA Toolbar Sandbox uses free and publicly available components, primarily React and React DOM (UI), React Router (navigation), Supabase JS (authentication and data), Bootstrap Icons (icons), plus Vite, TypeScript, Vitest, Playwright, and Archiver for development, testing, and packaging. These are open-source projects under permissive licenses, mainly MIT or Apache-2.0. Free and public does not mean public domain: each component, trademark, and work remains owned by its respective holder and subject to its original license. The extension uses operating-system fonts. The landing page uses the open fonts Bricolage Grotesque, Inter Tight and JetBrains Mono (SIL Open Font License 1.1), served by the site itself with no call to external font services. Google Chrome, Chrome Web Store, GitHub, Supabase, and Stripe belong to their respective owners and are governed by their own terms. QA Toolbar Sandbox publicly acknowledges and thanks these communities and providers; this credit does not imply sponsorship, partnership, or endorsement.",
    contactTitle: "Legal contact",
    contactBody: "Questions about intellectual property, licensing, or reports of unauthorized use can be sent to suporte@squidev.com.br.",
    languageNote: "The Portuguese version will prevail in case of interpretation divergence related to the Brazilian registration.",
    statusLoading: "Checking the registration's public status…",
    statusUnavailable: "The registration's public status is temporarily unavailable. No number or status will be assumed; please try again later.",
    status: {
      preparation: {
        title: "Software registration in preparation",
        body: "The computer program registration process for {software} is being prepared with INPI (Brazil's IP office).",
      },
      payment_pending: {
        title: "Software registration in progress",
        body: "The computer program registration process for {software} is in progress with Brazil's National Institute of Industrial Property (INPI).",
      },
      protocolled: {
        title: "Application filed with INPI",
        body: "The computer program registration application for {software} was filed with INPI under process no. {process}, on {date}.",
      },
      registered: {
        title: "Computer program registered with INPI",
        body: "{software} is a computer program registered with INPI under no. {number}, granted on {date}. Holder: {holder}.",
        disclaimer: "This registration concerns the legal protection of the computer program and does not represent certification, approval, or technical endorsement by INPI.",
      },
    },
  },
  terms: {
    eyebrow: "Terms of Use",
    title: "QA Toolbar Sandbox terms of use",
    lead: "The rules for using the extension and the subscription, in plain language.",
    effectiveDate: "Version 1, effective November 17, 2026.",
    sections: [
      { title: "1. Provider", body: "QA Toolbar Sandbox is provided by Matheus Bonotto, CNPJ 54.708.257/0001-21. Support: suporte@squidev.com.br, answered within 5 business days." },
      { title: "2. The service", body: "A Chrome extension with software testing tools. It helps QA work but does not guarantee your product is defect-free." },
      { title: "3. Plans, price and renewal", body: "Price, billing period and what each plan includes are shown before purchase. The subscription renews automatically at the end of each period until you cancel. Price changes are announced 30 days ahead and you may cancel before they apply." },
      { title: "4. Cancellation", body: "Cancel anytime under My account. Access continues until the end of the paid period, with no further charges." },
      { title: "5. Withdrawal and refund", body: "You may withdraw within 7 days of purchase or renewal (14 days for EU consumers) for a full refund, by cancelling under My account or e-mailing suporte@squidev.com.br. Automatic refunds apply once per account, e-mail and card; repeat requests or open disputes are reviewed by support. After that, cancelling only stops future charges." },
      { title: "6. Acceptable use", body: "Use the extension only on systems you are authorised to test. Do not use it to break in, commit fraud, collect third-party data without a legal basis, reverse-engineer the service or resell access." },
      { title: "7. Account and vouchers", body: "You are responsible for your password and account access. Vouchers and rewards are personal, have no cash value and may be revoked for abuse." },
      { title: "8. Liability", body: "Consumers keep all their statutory rights. For businesses, liability is limited to the amount paid in the last 12 months, except for wilful misconduct or gross negligence." },
      { title: "9. Suspension and termination", body: "We may suspend access for unlawful use or non-payment, always with notice. If we discontinue the service, we give 30 days' notice." },
      { title: "10. Law and venue", body: "Brazilian law. Consumers may sue in their own domicile; EU consumers keep the protections of their country. Businesses: courts of the provider's seat. Changes are announced before they apply." },
    ],
    checkoutNote: "Auto-renewing subscription. Cancel anytime. 7-day withdrawal (14 days in the EU) with a full refund.",
  },
  privacy: {
    back: "Back to the homepage",
    eyebrow: "Privacy Policy",
    title: "What QA Toolbar Sandbox asks from your browser",
    lead: "This page explains, in plain and complete language, which permissions the extension requests, what data we collect, how we process it, where it's stored, and who (if anyone) it's shared with.",
    effectiveDate: "Version 2, effective November 17, 2026.",
    permissionsTitle: "Requested permissions",
    permissions: [
      { name: "storage", reason: "Store your workspace (clients, projects, products, environments) locally in the browser, without sending it to external servers." },
      { name: "scripting", reason: "Inject the QA bar and testing tools into the page you're visiting, only when you trigger it." },
      { name: "tabs", reason: "Know which tab the bar should appear on and capture screenshots of the active tab when you trigger the evidence button." },
      { name: "host_permissions (all sites)", reason: "Let you use the extension on any site by default. You can restrict this in the extension's settings." },
      { name: "contextMenus", reason: "Add items to the mouse's right-click menu (e.g. \"Reveal test-id, selector and XPath\", \"Fill with fake data\") for quick access to tools without opening the bar." },
      { name: "alarms", reason: "Schedule a retry of the access/subscription check when the network fails temporarily, without keeping the extension constantly active in the background." },
      { name: "declarativeNetRequestWithHostAccess", reason: "Used only in the Breakpoint Viewer, so the phone preview receives a mobile browser identifier and the site shows its mobile version. It applies only to that preview, inside the viewer tab, and is undone when you close it. It does not read or change other pages, tabs, or requests, and it adds no new install warning." },
      { name: "externally_connectable (qatoolbarsandbox.web.app)", reason: "Let the official landing page hand your login session off to the extension when you sign in through the site, without resending your password." },
    ],
    dataCategoriesTitle: "Categories of data handled",
    dataCategoriesBody: "Personal identification: the email used to create and access an account. Authentication: password during sign-in, session token, and sandbox-only credentials the user saves in the local workspace. Financial information: subscription status and sandbox-only payment methods stored locally; real card data is entered directly into Stripe. Web history and resources: the current page URL, title, domain, and requests when required by a visible tool. User activity: clicks, keys, mouse movement, and scrolling only while the user activates recording, inspection, Key View, or an equivalent tool. Website content: text, HTML elements, links, images, API responses, and screenshots selected by the user for testing or evidence. We do not collect health data, precise location, or personal communications.",
    collectionTitle: "1. Data collection",
    collectionBody: "To fulfill its purpose as a QA tool, the extension processes, always locally, in your browser, and never sent to our servers, the activity you generate on the pages you're testing (clicks, keystrokes, mouse position, observed network requests) and the content of those pages (text, HTML structure elements, screenshots, API responses) exactly when you trigger a tool like Click Spy, Key View, Element Capture, Inspectors, or Screenshot. This local processing is the product's core purpose: helping you observe and document the behavior of sites you're testing yourself. Separately, for authentication and billing, we collect and send to our servers only: email and password when you create an account or sign in (your password is never stored in plain text, it's hashed by Supabase's authentication service before any storage); payment details (card, etc.) entered directly on Stripe's secure page, which never pass through our servers or the extension; a voucher code, if you redeem one; and, if you voluntarily join a referral campaign, the public link and feedback you submit. The rest of your workspace content, clients, projects, products, environments, test accounts, macros, also stays only in your browser. Exception, Multi Tester: when you create or join a room, we send to our server (Supabase Realtime) your nickname, colour, the page URL, cursor position, shared clicks, chat and proposed actions, which are visible to the room participants.",
    processingTitle: "2. Processing",
    processingBody: "Your sign-in is processed by Supabase's authentication functions, which verify email/password and return a temporary session token. The extension periodically checks (every few minutes, with local caching) whether your subscription is active, to know which tools to unlock, that check only uses the session token, never your email or password again. Payments are processed entirely by Stripe; we only receive the charge status back (active, past due, cancelled), never the card number. Screenshots and evidence are captured locally by the browser and downloaded straight to your computer, they never pass through any server of ours.",
    storageTitle: "3. Storage",
    storageBody: "Your workspace, macros, test-account credentials, and sandbox payment methods live only in chrome.storage.local, tied to your Chrome profile. Screenshots and other evidence are generated locally and downloaded to the destination selected by your browser; our server does not store them. A local copy of your session and plan status also remains in chrome.storage.local. Email, password hash, subscription data, vouchers, and voluntary campaign participation live in Supabase. Real payment data lives exclusively in Stripe.",
    sharingTitle: "4. Sharing with third parties",
    sharingBody: "We never sell, rent, or share your data with advertisers or data brokers, or for advertising or tracking. Supabase receives email, authentication credentials, session, subscription, voucher, and campaign data to authenticate accounts and operate the backend. Stripe directly receives real payment data, email, and information required for checkout, subscriptions, refunds, and fraud prevention. Resend receives an email address and the operational message content required to deliver confirmations, password recovery, security codes, and payment notices. Google Firebase Hosting serves the public website and may process technical connection data such as IP addresses and HTTP logs. These providers are in the US; international transfers rely on standard contractual clauses (GDPR art. 46; LGPD art. 33). We may also share the minimum required by law or for fraud and security protection. Tested-page content, screenshots, sandbox credentials, and sandbox payment methods are not shared with these providers.",
    retentionTitle: "5. Data retention",
    retentionBody: "While your account is active, we keep your e-mail and subscription data to provide the service. Tax and payment records: 5 years. Access logs: 6 months (Brazilian Internet Act, art. 15). Rate-limit counters (with the IP hashed, never the raw IP): up to 24 hours. Multi Tester chat and votes: kept until you delete your account. When you delete your account under \"My account\", we cancel any active subscription and erase your personal data, keeping only what the law requires for the periods above. Your workspace content can be deleted anytime in the extension itself.",
    rightsTitle: "6. Your rights",
    rightsBody: "You can access, correct, export or delete your data anytime under \"My account\", or ask by e-mail at suporte@squidev.com.br. Legal bases: performance of contract (account, subscription and Multi Tester), legal obligation (tax and access records) and legitimate interest (security, fraud prevention and rate limits). You may complain to Brazil's ANPD or, in the European Union, to your national data protection authority.",
    securityTitle: "7. Security",
    securityBody: "All transmissions between the extension, landing page, Supabase, and Stripe use HTTPS. Real passwords are not logged or stored in plain text. Session tokens remain in the extension's local storage and are sent only to authenticated service endpoints. Sensitive fields are masked in the interface, and screenshots, page content, sandbox credentials, and sandbox payment methods are not sent to our servers. The extension executes no remote JavaScript or WebAssembly.",
    limitedUseTitle: "8. Limited Use: Chrome Web Store",
    limitedUseBody: "QA Toolbar Sandbox's use and transfer of information complies with the Chrome Web Store User Data Policy, including the Limited Use requirements. We use data only to provide or improve user-requested QA tools, authenticate accounts, verify paid access, process payments, and meet legal or security obligations. We do not sell data or use it for personalized advertising, commercial profiling, credit assessment, or lending, and we do not permit human reading except with specific user consent, for security, or when legally required.",
    contactTitle: "Contact",
    contactBody: "Controller: Matheus Bonotto, CNPJ 54.708.257/0001-21. Data protection contact and support: suporte@squidev.com.br. We reply within 15 days (one month under the GDPR).",
  },
  trust: {
    back: "Back",
    title: "What the extension accesses and what happens to your data",
    lead: "No fine print: every permission has a reason and a visible tool behind it.",
    factsTitle: "In short",
    facts: [
      { title: "What stays in your browser", body: "Workspace, test accounts, macros, screenshots and recordings. None of it is sent to us." },
      { title: "What reaches us", body: "Your email, plan status and vouchers. If you take part, also the points campaign and whatever you share in a Multi Tester room." },
      { title: "Who handles payment", body: "Stripe. Your card number never passes through us or the extension: we only learn whether the subscription is active." },
      { title: "How to delete everything", body: "In My account, deleting the account cancels the subscription and erases your personal data. Only the tax records the law requires are kept." },
    ],
    architectureEyebrow: "How data flows",
    architectureTitle: "Three apps, one account service, no surprises",
    architectureLead: "The landing page, admin panel and extension talk to the same account service.",
    architectureFootnote: "There is no hidden intermediate server.",
    permissionsAnchorTitle: "Every permission and why",
    simpleExplanationBody: "Some tools need to read the open page to find elements, capture evidence or see requests. Chrome's warning shows the maximum access allowed; the extension only uses it when you turn the tool on.",
    securityAnchorTitle: "How we protect your data",
    securityPoints: [
      "All traffic between the extension, the site and the account and payment services uses HTTPS.",
      "Passwords are never stored in plain text or written to logs.",
      "Sensitive fields are masked on the toolbar.",
      "Screenshots, tested page content and sandbox data never leave your browser.",
      "The extension never runs code downloaded from the internet.",
    ],
    fullPolicyLinkLabel: "Read the full privacy policy",
  },
  resetPassword: {
    eyebrow: "QA Toolbar Sandbox",
    title: "Reset password",
    lead: "Choose a new password for your account.",
    newPasswordLabel: "New password",
    confirmPasswordLabel: "Confirm new password",
    submit: "Finish",
    working: "Please wait…",
    success: "Password updated. You can now sign in with the new password.",
    successCta: "Back to home",
    mismatch: "Passwords do not match.",
    tooShort: "Password must be at least 8 characters.",
    invalidLink: "This reset link is invalid or has expired. Request a new one from \"Forgot my password\".",
    genericError: "Could not update your password right now. Try again.",
    backLink: "Back to home",
  },
  notFound: {
    title: "Page not found",
    body: "The requested address does not exist or has moved.",
    back: "Back to home",
  },
};

export const translations: Record<Locale, Dictionary> = { "pt-BR": pt, es, en };
