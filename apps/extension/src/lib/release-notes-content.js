// What changed in each version, shown once after Chrome updates the extension (badge "NEW", toolbar
// bell and a one-time modal, plus the Settings dialog). Shared by toolbar.js and options.js as a
// classic script, like the other *-content.js files.
//
// Why a registry instead of one fixed text: the update notice used to be a single hardcoded list
// written for an old version, so every later update showed the same stale sentences (founder report
// 2026-10-23). Every release that changes something the user can see adds its entry here; a user who
// skipped versions sees the notes of every version after the one they had.
window.QTS_RELEASE_NOTES = (() => {
  const NOTES = Object.freeze([
    {
      version: "1.4.59",
      "pt-BR": [
        "Monitor de erros: a explicação do erro e a origem de cada requisição ficaram legíveis no tema claro e no escuro.",
      ],
      en: [
        "Error monitor: the error explanation and the source of each request are now readable in light and dark themes.",
      ],
      es: [
        "Monitor de errores: la explicación del error y el origen de cada solicitud ahora se leen bien en el tema claro y en el oscuro.",
      ],
    },
    {
      version: "1.4.58",
      "pt-BR": [
        "Configurar o seu site ficou com 1 clique: abra o site, clique no ícone e escolha STAGE, PROD, QA ou outro nome. Produto e cliente são criados sozinhos; o resto fica em Avançado.",
        "Sessão de teste guarda todos os status (Pass 2, Fail 1), o ID do item e os erros HTTP vistos, e o relatório já vem preenchido com isso.",
        "Roteiros de teste: o que a tela mostrou vira Resultado observado, e o Então fica para você escrever o resultado esperado. Copiar como .feature.",
        "Teclado: Esc fecha o painel (com texto digitado, o primeiro Esc só sai do campo), o foco entra no painel aberto e a busca abre o melhor resultado.",
        "Screenshot avisa o nome do arquivo, tour rápido em 3 passos e um nome só para cada ferramenta.",
      ],
      en: [
        "Setting up your site now takes 1 click: open the site, click the icon and pick STAGE, PROD, QA or another name. Product and client are created for you; the rest is under Advanced.",
        "Test session keeps every status (Pass 2, Fail 1), the item ID and the HTTP errors seen, and the report comes prefilled with them.",
        "Test Scenarios: what the screen showed becomes Observed result, and Then is left for you to write the expected result. Copy as .feature.",
        "Keyboard: Esc closes the panel (with typed text, the first Esc only leaves the field), focus moves into the open panel and search opens the best match.",
        "Screenshot shows the file name, quick tour in 3 steps and one name per tool.",
      ],
      es: [
        "Configurar tu sitio ahora es 1 clic: abre el sitio, haz clic en el icono y elige STAGE, PROD, QA u otro nombre. Producto y cliente se crean solos; el resto queda en Avanzado.",
        "La sesión de prueba guarda todos los estados (Pass 2, Fail 1), el ID del ítem y los errores HTTP vistos, y el informe ya viene completado con eso.",
        "Guiones de prueba: lo que mostró la pantalla pasa a Resultado observado, y el Entonces queda para que escribas el resultado esperado. Copiar como .feature.",
        "Teclado: Esc cierra el panel (con texto escrito, el primer Esc solo sale del campo), el foco entra en el panel abierto y la búsqueda abre el mejor resultado.",
        "La captura avisa el nombre del archivo, tour rápido en 3 pasos y un solo nombre para cada herramienta.",
      ],
    },
    {
      version: "1.4.57",
      "pt-BR": [
        "Menu Ferramentas mais simples: as 8 ferramentas do dia a dia ficam em Essenciais e o resto em Avançado, a um clique. Nenhuma ferramenta foi removida e a busca continua achando todas.",
        "Primeiro acesso em 3 passos: entrar, escolher perfil e onde a barra aparece, e um tour rápido de 4 balões. O tutorial completo continua em Configurações > Tutorial.",
        "Janela do ícone mais curta: só Produto, Ambientes e Salvar. Regra e exibição ficam em Avançado.",
        "Acessibilidade: foco visível em toda a barra, Esc fecha menus e janelas, setas navegam no menu Ferramentas e todo botão de ícone tem nome para leitor de tela.",
        "Visual novo, com as cores da marca (azul e marinho), textos maiores e avisos discretos no canto da tela: cartões curtos que somem sozinhos, sem cobrir a barra nem o conteúdo.",
      ],
      en: [
        "Simpler Tools menu: the 8 everyday tools are under Essentials and everything else under Advanced, one click away. No tool was removed and search still finds all of them.",
        "First access in 3 steps: sign in, pick a profile and where the bar shows up, and a quick 4-balloon tour. The full tutorial is still in Settings > Tutorial.",
        "Shorter icon window: only Product, Environments and Save. Rule and display are under Advanced.",
        "Accessibility: visible focus across the bar, Esc closes menus and windows, arrow keys move through the Tools menu and every icon button has a screen reader name.",
        "New look in the brand colors (blue and navy), larger text and quiet notices in the corner of the screen: short cards that leave on their own without covering the bar or the content.",
      ],
      es: [
        "Menú Herramientas más simple: las 8 herramientas del día a día están en Esenciales y el resto en Avanzado, a un clic. No se eliminó ninguna herramienta y la búsqueda sigue encontrando todas.",
        "Primer acceso en 3 pasos: iniciar sesión, elegir perfil y dónde aparece la barra, y un tour rápido de 4 globos. El tutorial completo sigue en Configuración > Tutorial.",
        "Ventana del icono más corta: solo Producto, Entornos y Guardar. Regla y visualización quedan en Avanzado.",
        "Accesibilidad: foco visible en toda la barra, Esc cierra menús y ventanas, las flechas recorren el menú Herramientas y todo botón de icono tiene nombre para lector de pantalla.",
        "Nuevo aspecto con los colores de la marca (azul y marino), textos más grandes y avisos discretos en la esquina de la pantalla: tarjetas cortas que se van solas sin tapar la barra ni el contenido.",
      ],
    },
    {
      version: "1.4.56",
      "pt-BR": ["Novo: perfis de uso. Escolha Automação, Manual, Explorador ou Personalizar e o menu Tools mostra só o que importa, com as ferramentas certas fixas na barra. Dá para mudar depois em Configurações > Ferramentas e atalhos."],
      en: ["New: usage profiles. Pick Automation, Manual, Explorer or Customize and the Tools menu shows only what matters, with the right tools pinned to the bar. You can change it later in Settings > Tools and shortcuts."],
      es: ["Nuevo: perfiles de uso. Elige Automatización, Manual, Explorador o Personalizar y el menú Tools muestra solo lo que importa, con las herramientas correctas fijas en la barra. Puedes cambiarlo después en Configuración > Herramientas y atajos."],
    },
    {
      version: "1.4.55",
      "pt-BR": ["Auto preenchimento mais coerente (uma pessoa por país, data de nascimento certa, sem marcar marketing), Gravador de Passos com nomes curtos, PDF que exige título e passos, histórico de rede sem tokens e busca de ferramentas por sinônimos."],
      en: ["More coherent Auto Fill (one person per country, correct birth date, never ticks marketing), Steps Recorder with short names, PDF that requires a title and steps, network history without tokens and tool search by synonyms."],
      es: ["Auto relleno más coherente (una persona por país, fecha de nacimiento correcta, sin marcar marketing), Grabador de Pasos con nombres cortos, PDF que exige título y pasos, historial de red sin tokens y búsqueda de herramientas por sinónimos."],
    },
    {
      version: "1.4.54",
      "pt-BR": ["Simular HTTP agora aceita filtro de URL, várias vezes e manter após recarregar, ignora telemetria e avisa na tela quando uma regra é armada ou usada."],
      en: ["Simulate HTTP now accepts a URL filter, several uses and keeping the rule after reload, skips telemetry and shows a notice when a rule is armed or used."],
      es: ["Simular HTTP ahora acepta filtro de URL, varios usos y mantener tras recargar, ignora la telemetría y avisa en pantalla cuando una regla se arma o se usa."],
    },
    {
      version: "1.4.53",
      "pt-BR": ["Testar tamanhos de tela: o Zoom do site agora simula o zoom do navegador de verdade, sem criar rolagem lateral que o site não tem."],
      en: ["Screen size testing: Site zoom now simulates real browser zoom, without creating sideways scrolling the site does not have."],
      es: ["Probar tamaños de pantalla: el Zoom del sitio ahora simula el zoom real del navegador, sin crear desplazamiento lateral que el sitio no tiene."],
    },
    {
      version: "1.4.52",
      "pt-BR": ["Mais segurança na sua conta: o acesso guardado no navegador agora vale só para a conta que fez login."],
      en: ["Stronger account security: the access saved in the browser now only works for the account that signed in."],
      es: ["Más seguridad en tu cuenta: el acceso guardado en el navegador ahora solo vale para la cuenta que inició sesión."],
    },
    {
      version: "1.4.51",
      "pt-BR": [
        "A barra não desloca mais o conteúdo de sites com layout centralizado (páginas de manutenção, login e landing): imagens e textos ficam no lugar certo, sem rolagem lateral.",
      ],
      en: [
        "The bar no longer shifts the content of sites with a centered layout (maintenance, login and landing pages): images and text stay in place, with no sideways scrolling.",
      ],
      es: [
        "La barra ya no desplaza el contenido de sitios con diseño centrado (páginas de mantenimiento, login y landing): imágenes y textos quedan en su lugar, sin desplazamiento lateral.",
      ],
    },
    {
      version: "1.4.50",
      "pt-BR": [
        "Criar workspace refeito: cliente, produto e onde a barra aparece, com um exemplo em cada passo.",
        "Cada ambiente agora tem nome, cor e os endereços (URLs) onde a barra dele aparece, tudo no mesmo cartão.",
        "Um resumo mostra o que vai ser criado antes de salvar, e nada é salvo antes de você clicar em Concluir.",
        "Vouchers exclusivos de um domínio de e-mail agora explicam por que não podem ser usados com outra conta.",
      ],
      en: [
        "Create workspace rebuilt: client, product and where the bar appears, with an example in each step.",
        "Each environment now has a name, a color and the addresses (URLs) where its bar appears, all in the same card.",
        "A summary shows what will be created before saving, and nothing is saved until you click Finish.",
        "Vouchers limited to one email domain now explain why they can't be used with another account.",
      ],
      es: [
        "Crear workspace rehecho: cliente, producto y dónde aparece la barra, con un ejemplo en cada paso.",
        "Cada ambiente ahora tiene nombre, color y las direcciones (URLs) donde aparece su barra, todo en la misma tarjeta.",
        "Un resumen muestra lo que se va a crear antes de guardar, y nada se guarda hasta que hagas clic en Finalizar.",
        "Los vouchers exclusivos de un dominio de correo ahora explican por qué no se pueden usar con otra cuenta.",
      ],
    },
    {
      version: "1.4.49",
      "pt-BR": [
        "Novo botão ⟳ \"Buscar atualizações\" no popup: procura a versão nova e reinicia a extensão para aplicá-la.",
        "Cliente, projeto e ambiente na barra não mostram mais o cursor de ajuda (?) ao passar o mouse.",
      ],
      en: [
        "New ⟳ \"Check for updates\" button in the popup: looks for a new version and restarts the extension to apply it.",
        "Client, project and environment in the bar no longer show the help (?) cursor on hover.",
      ],
      es: [
        "Nuevo botón ⟳ \"Buscar actualizaciones\" en el popup: busca la versión nueva y reinicia la extensión para aplicarla.",
        "Cliente, proyecto y entorno en la barra ya no muestran el cursor de ayuda (?) al pasar el mouse.",
      ],
    },
    {
      version: "1.4.48",
      "pt-BR": [
        "Multi Testador: o convidado segue a página do host, e os cursores de todos aparecem na mesma tela, como no Figma e no Miro.",
        "Multi Testador: a confirmação de todos só é pedida em ações reais (botões, links e envios), não ao clicar em qualquer parte da página.",
        "Cursor personalizado mais leve: o ponteiro desenhado não trava mais o mouse.",
        "Depois de cada atualização, esta lista do que mudou abre sozinha uma vez.",
      ],
      en: [
        "Multi Tester: guests follow the host's page, and everyone's cursors show on the same screen, like in Figma and Miro.",
        "Multi Tester: everyone's confirmation is only asked for real actions (buttons, links and submits), not for a click anywhere on the page.",
        "Lighter custom cursor: the drawn pointer no longer makes the mouse lag.",
        "After each update, this list of what changed opens by itself once.",
      ],
      es: [
        "Multi Tester: el invitado sigue la página del anfitrión, y los cursores de todos aparecen en la misma pantalla, como en Figma y Miro.",
        "Multi Tester: la confirmación de todos solo se pide en acciones reales (botones, enlaces y envíos), no al hacer clic en cualquier parte de la página.",
        "Cursor personalizado más liviano: el puntero dibujado ya no traba el ratón.",
        "Después de cada actualización, esta lista de cambios se abre sola una vez.",
      ],
    },
    {
      version: "1.4.46",
      "pt-BR": [
        "Cursor personalizado: as cores do clique esquerdo, direito e do meio agora aparecem na prévia e no clique real.",
        "Novas cores de corpo e de linhas do mouse, para combinar do seu jeito, e o botão Restaurar padrão.",
        "Simulador de dispositivos: a tela de celular sempre se identifica como celular, inclusive ao navegar dentro dela.",
        "Com a barra em todos os sites, o logo do QA Toolbar Sandbox aparece no lugar do ambiente.",
      ],
      en: [
        "Custom cursor: left, right and middle click colors now show in the preview and on real clicks.",
        "New mouse body and line colors to mix your own look, plus a Restore defaults button.",
        "Device simulator: the phone view always identifies as a phone, even when you navigate inside it.",
        "With the toolbar on all sites, the QA Toolbar Sandbox logo shows in place of the environment.",
      ],
      es: [
        "Cursor personalizado: los colores del clic izquierdo, derecho y central ahora aparecen en la vista previa y en el clic real.",
        "Nuevos colores de cuerpo y líneas del ratón para combinar a tu manera, y el botón Restaurar predeterminado.",
        "Simulador de dispositivos: la vista de celular siempre se identifica como celular, incluso al navegar dentro de ella.",
        "Con la barra en todos los sitios, el logo de QA Toolbar Sandbox aparece en lugar del entorno.",
      ],
    },
    {
      version: "1.4.45",
      "pt-BR": [
        "O login lembra os e-mails que já entraram neste navegador.",
        "Com a barra em todos os sites, ela usa a cor do tema escolhido em Configurações.",
      ],
      en: [
        "Sign-in remembers the e-mails that already signed in on this browser.",
        "With the toolbar on all sites, it uses the theme color chosen in Settings.",
      ],
      es: [
        "El inicio de sesión recuerda los correos que ya entraron en este navegador.",
        "Con la barra en todos los sitios, usa el color del tema elegido en Configuración.",
      ],
    },
    {
      version: "1.4.44",
      "pt-BR": [
        "Multi Testador: cliques e envios dos convidados viram propostas para o host, e ações que salvam ou excluem esperam a aprovação de todos.",
      ],
      en: [
        "Multi Tester: guest clicks and submits become proposals for the host, and actions that save or delete wait for everyone's approval.",
      ],
      es: [
        "Multi Tester: los clics y envíos de los invitados se vuelven propuestas para el anfitrión, y las acciones que guardan o eliminan esperan la aprobación de todos.",
      ],
    },
  ]);

  const parse = (version) => String(version || "").split(".").map((part) => Number.parseInt(part, 10) || 0);
  const compare = (a, b) => {
    const left = parse(a);
    const right = parse(b);
    for (let index = 0; index < Math.max(left.length, right.length); index += 1) {
      const diff = (left[index] || 0) - (right[index] || 0);
      if (diff) return diff;
    }
    return 0;
  };
  const localeKey = (locale) => {
    const value = String(locale || "pt-BR").toLowerCase();
    if (value.startsWith("en")) return "en";
    if (value.startsWith("es")) return "es";
    return "pt-BR";
  };

  const COPY = Object.freeze({
    "pt-BR": { title: (version) => `Atualizado para a versão ${version}`, intro: "Seus dados e configurações anteriores foram preservados. O que mudou:", fallback: "Melhorias de estabilidade e correções.", action: "Entendi" },
    en: { title: (version) => `Updated to version ${version}`, intro: "Your existing data and settings were preserved. What changed:", fallback: "Stability improvements and fixes.", action: "Got it" },
    es: { title: (version) => `Actualizado a la versión ${version}`, intro: "Tus datos y configuraciones anteriores se conservaron. Qué cambió:", fallback: "Mejoras de estabilidad y correcciones.", action: "Entendido" },
  });
  // A cap only so a user many versions behind does not get an endless list; 8 already cut the notes
  // of a user coming from 1.4.44 (1.4.46 and 1.4.47 filled it), and 15 did again at 1.4.51. The drawer scrolls.
  const MAX_ITEMS = 20;

  // Notes of every version after `previousVersion` up to `currentVersion`, newest first. Without a
  // previous version (unknown), only the current version's notes.
  function copyFor({ version, previousVersion, locale }) {
    const key = localeKey(locale);
    const copy = COPY[key];
    const entries = NOTES.filter((entry) => compare(entry.version, version) <= 0 && (previousVersion ? compare(entry.version, previousVersion) > 0 : compare(entry.version, version) === 0));
    const items = entries.flatMap((entry) => entry[key] || entry["pt-BR"]).slice(0, MAX_ITEMS);
    return { title: copy.title(version || ""), intro: copy.intro, items: items.length ? items : [copy.fallback], action: copy.action };
  }

  return Object.freeze({ notes: NOTES, copyFor, compare });
})();
