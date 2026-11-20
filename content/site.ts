// All site copy, PT-BR and EN-US. Text mirrors the original site word for word.
export type Lang = "pt" | "en";

export type CertStatus = "available" | "soon";
export type Certifier = "CompTIA" | "Cisco" | "Microsoft" | "Veeam";
export type CertGroup = "security" | "network" | "cloud";

export interface Cert {
  code: string;
  name: string;
  certifier: Certifier;
  status: CertStatus;
  group: CertGroup;
  href?: string;
}

export const CERTS: Cert[] = [
  {
    code: "SY0-701",
    name: "CompTIA Security+ SY0-701",
    certifier: "CompTIA",
    status: "available",
    group: "security",
    href: "#pacotes", // página própria da certificação ainda não existe: leva aos pacotes da Home
  },
  { code: "CS0-004", name: "CompTIA CySA+ (CS0-004)", certifier: "CompTIA", status: "soon", group: "security" },
  { code: "PT0-003", name: "CompTIA PenTest+ (PT0-003)", certifier: "CompTIA", status: "soon", group: "security" },
  { code: "N10-009", name: "CompTIA Network+ (N10-009)", certifier: "CompTIA", status: "soon", group: "network" },
  {
    code: "200-301",
    name: "Cisco CCNA (200-301)",
    certifier: "Cisco",
    status: "available",
    group: "network",
    href: "#pacotes", // página própria da certificação ainda não existe: leva aos pacotes da Home
  },
  { code: "AZ-900", name: "Microsoft Azure Fundamentals (AZ-900)", certifier: "Microsoft", status: "soon", group: "cloud" },
  { code: "VMCE", name: "Veeam Certified Engineer (VMCE)", certifier: "Veeam", status: "soon", group: "cloud" },
];

export const EXAM_CODES = CERTS.map((c) => c.code);

/** Fabricantes na faixa rolante (pedido do usuário, 15/11/2026). Só nomes em texto, sem logotipo. */
export const VENDORS = ["CompTIA", "ISC²", "Cisco", "Microsoft", "Amazon", "Veeam"];

/** Fonte de cada fabricante na faixa: mesmo estilo da marca, sem recriar o logotipo (decisão do usuário, 15/11/2026). */
export const VENDOR_FONTS: Record<string, { family: string; weight: number; tracking: string }> = {
  CompTIA: { family: "var(--font-v-comptia)", weight: 600, tracking: "-0.01em" },
  "ISC²": { family: "var(--font-v-isc)", weight: 700, tracking: "-0.02em" },
  Cisco: { family: "var(--font-v-cisco)", weight: 600, tracking: "-0.01em" },
  Microsoft: { family: "var(--font-v-microsoft)", weight: 600, tracking: "-0.02em" },
  Amazon: { family: "var(--font-v-amazon)", weight: 700, tracking: "-0.02em" },
  Veeam: { family: "var(--font-v-veeam)", weight: 800, tracking: "-0.01em" },
};

/**
 * Cor de marca de cada fabricante na faixa, em versão suavizada (mesmo tom, ~55% da saturação)
 * para não destoar do fundo grafite. Originais: CompTIA #E4222E, ISC2 #00A86B, Cisco #00BCEB,
 * Microsoft #F25022/#7FBA00/#00A4EF/#FFB900, Amazon #FF9900, Veeam #00B336. Contraste mínimo 5,3.
 */
export const VENDOR_COLORS: Record<string, string> = {
  CompTIA: "#E17E77",
  "ISC²": "#71AE8C",
  Cisco: "#73B5CE",
  Microsoft: "linear-gradient(90deg, #DB846D 0 25%, #91B269 25% 50%, #6BA6CE 50% 75%, #DDB876 75%)",
  Amazon: "#E0A873",
  Veeam: "#6EB172",
};

const pt = {
  skip: "Pular para o conteúdo",
  nav: {
    home: "Home",
    how: "Como funciona",
    packages: "Pacotes",
    certs: "Certificações",
    faq: "Perguntas",
    map: "Mapa da prova",
    allCerts: "Ver todas as certificações",
    soon: "em breve",
    lang: "Idioma",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
  },
  langToggle: "PT ⇄ EN",
  clientArea: "Área do Cliente",
  cta: "Ver certificações",
  availableTag: "Disponível",
  bf: { label: "Black Friday", date: "27.11", sr: "Black Friday em 27 de novembro." },
  hero: {
    eyebrow: "Certificações internacionais de segurança e TI",
    // Título pedido pelo usuário (15/11/2026): nomeia o que a pessoa procura para a prova.
    titleLead: "Questões comentadas, PBQs, simulados",
    titleEmphasis: "e resumo completo.",
    sub: "Treine com explicação em cada alternativa e faça simulados cronometrados, em português e inglês.",
    ctaPrimary: "Ver certificações",
    ctaSecondary: "Ver como funciona",
  },
  quiz: {
    header: "Simulado · Security+ SY0-701",
    time: "Tempo",
    progress: "Questão 12 de 78",
    domain: "Domínio 2.0 · Ameaças",
    question: "Um funcionário recebe um e-mail que imita o banco e pede a senha por um link. Que ataque é esse?",
    options: ["Vishing", "Phishing", "Smishing", "Pharming"],
    correct: 1,
    idle: "Escolha uma alternativa. A explicação aparece aqui.",
    right: "Correta.",
    wrong: "Incorreta.",
    // Nosso método (pedido do usuário, 15/11/2026): cada alternativa errada diz por que está errada
    // e como a questão seria se ela fosse a correta. A correta diz por que está certa.
    whyRight: "Por que está correta",
    whyWrong: "Por que está errada",
    wouldBe: "Seria a correta se",
    explanations: [
      {
        why: "Vishing é o golpe por ligação ou mensagem de voz. Aqui o contato chegou por e-mail.",
        wouldBe: "alguém ligasse para o funcionário fingindo ser do banco e pedisse a senha por telefone.",
      },
      {
        why: "Phishing é o e-mail que se passa por alguém confiável, como o banco, para roubar dados. O e-mail falso e o link pedindo a senha são exatamente isso.",
        wouldBe: "",
      },
      {
        why: "Smishing é o mesmo golpe feito por SMS. Aqui a mensagem chegou por e-mail.",
        wouldBe: "o funcionário recebesse um SMS imitando o banco com um link pedindo a senha.",
      },
      {
        why: "Pharming leva a pessoa a um site falso mesmo quando ela digita o endereço certo, por DNS adulterado ou arquivo hosts alterado. Aqui ninguém mexeu no endereço: o golpe veio num e-mail.",
        wouldBe: "o funcionário digitasse o endereço do banco no navegador e caísse num site falso que pede a senha.",
      },
    ],
    mode: "Modo treino: troque a resposta quando quiser",
    link: "Ver como funciona",
    badges: ["Explicação em cada alternativa", "Tempo da prova real", "PT-BR e EN-US"],
  },
  stats: [
    { n: "7", label: "certificações no catálogo" },
    { n: "3", label: "módulos: resumos, simulados e PBQs" },
    { n: "2", label: "idiomas: PT-BR e EN-US" },
    { n: "3", label: "pacotes por certificação" },
  ],
  tags: ["PT-BR", "EN-US", "PBQ", "BLUEPRINT", "TREINO", "SIMULADO"],
  quality: {
    tag: "qualidade",
    title: "O que você leva em cada certificação",
    question: "Uma empresa quer negar o acesso mesmo que uma senha vaze. Qual controle adiciona essa proteção?",
    options: [
      "Política de senhas mais longas",
      "Autenticação multifator (MFA)",
      "Troca de senha a cada 30 dias",
      "CAPTCHA no login",
    ],
    correct: 1,
    wrongPick: 2,
    // Método completo (pedido do usuário, 20/11/2026): por que a alternativa erra E qual pergunta a tornaria
    // a certa, para reconhecer a questão quando a prova real trocar as palavras.
    wrongLabel: "Por que está errada",
    note: "Se a senha vazar hoje, ela ainda vale até a troca.",
    wouldLabel: "Seria a correta se a pergunta fosse",
    wouldQuestion: "Qual prática limita por quanto tempo uma senha vazada continua funcionando?",
    cardTitle: "Cada erro vira duas lições",
    cardSub: "Por que a alternativa está errada e qual pergunta a tornaria certa. Se a prova real mudar as palavras, você reconhece a questão.",
    // "90 min" era só da Security+; o tempo varia por certificação (20/11/2026).
    items: [
      { kind: "summary", big: "", text: "Resumo completo explicado, do zero ao nível da prova" },
      { kind: "time", big: "", text: "Simulados no tempo e na composição oficiais de cada prova" },
      { kind: "lang", big: "PT ⇄ EN", text: "Estude em português, faça a prova em inglês" },
      { kind: "terminal", big: "", text: "PBQs no navegador, sem máquina virtual" },
      { kind: "domains", big: "", text: "Desempenho por domínio" },
    ],
  },
  catalog: {
    tag: "certificacoes",
    kicker: "Catálogo de certificações",
    title: "Certificações",
    searchLabel: "Buscar certificação",
    searchPlaceholder: "SY0-701, CCNA, AZ-900...",
    certifierLabel: "Certificadora",
    statusLabel: "Status",
    all: "Todas",
    available: "Disponíveis",
    soon: "Em breve",
    count: (n: number, total: number) => `${n} de ${total} certificações`,
    legendAvailable: "Disponível agora",
    legendSoon: "Em breve (roadmap)",
    statusAvailable: "Disponível agora",
    statusSoon: "Em breve",
    groups: { security: "Segurança", network: "Redes", cloud: "Nuvem e infraestrutura" },
    action: "Ver pacotes e simulados",
    empty: "Nenhuma certificação encontrada com esses filtros. Tente outro código ou limpe a busca.",
    clear: "Limpar filtros",
  },
  how: {
    tag: "como-funciona",
    title: "Veja como você vai estudar",
    tabs: {
      summaries: {
        label: "Resumos",
        lead: "Um capítulo por domínio oficial. Marque o progresso e troque de idioma sem perder a página.",
        header: "Resumos · Security+ SY0-701",
      },
      // Aba pedida pelo usuário (20/11/2026), com 3 páginas reais do resumo da CySA+.
      explained: {
        label: "Resumo Explicado",
        lead: "Cada tópico com caso de uso real e comandos comentados, parâmetro por parâmetro.",
        header: "Resumo Explicado · CySA+ CS0-004",
      },
      exams: {
        label: "Simulados",
        lead: "Mesmo tempo e mesma composição da prova. No fim, seu desempenho por domínio.",
        header: "Simulados · Security+ SY0-701",
      },
      pbqs: {
        label: "PBQs",
        lead: "A questão prática da prova: você age sobre uma cena, direto no navegador.",
        header: "PBQs · Security+ SY0-701",
      },
    },
    chapters: ["1.0 Conceitos", "2.0 Ameaças", "3.0 Arquitetura", "4.0 Operações", "5.0 Gestão"],
    chapterTitle: "2.4 Ataques de acesso",
    chapterBody:
      "Brute force, password spraying e credential stuffing diferem pelo padrão de tentativas: mesma conta vs. mesma senha em contas diferentes vs. credenciais vazadas reaproveitadas...",
    progress: "Seu progresso: 38%",
    pages: [
      { src: "/amostras/cysa-indice.png", w: 710, h: 654, label: "Índice", alt: "Índice do resumo da CySA+ CS0-004, com os objetivos dos quatro domínios e a página de cada aula" },
      { src: "/amostras/cysa-bloco-1.png", w: 669, h: 870, label: "Bloco 1", alt: "Bloco 1, Fundamentos de AI para o SOC: termos base e aplicação prática com comandos comentados" },
      { src: "/amostras/cysa-bloco-7.png", w: 670, h: 751, label: "Bloco 7", alt: "Bloco 7, SLA, SLO e gestão de mudanças: conceitos, aplicação prática, comando comentado e exemplo" },
    ],
    pagesHint: "Abra uma página para ler em tamanho real.",
    pageOpen: "Abrir página",
    pageClose: "Fechar página",
    examProgress: "Questão 51 de 78",
    examTime: "Tempo",
    terminal: "Terminal",
    topology: "Topologia",
    dragDrop: "Arrastar e soltar",
    config: "Configuração",
    oldWay: "Do jeito antigo:",
    ourWay: "Com The Lords Academy:",
    // Comparativo movido de Pacotes para Como funciona (pedido do usuário, 17/11/2026).
    compare: [
      {
        title: "Resumo Completo",
        old: "Teoria solta, sem exemplo nem comando",
        ours: "Do zero ao nível da prova: cada tópico com caso de uso real, as ferramentas usadas e comandos reais comentados, parâmetro por parâmetro",
      },
      {
        title: "Explicação de erro",
        old: "Só o gabarito, sem contexto",
        ours: "Por que a alternativa está errada e qual pergunta a tornaria a certa",
      },
      { title: "PBQ", old: "Vídeo gravado, sem prática", ours: "Simulação interativa de terminal e topologia" },
      {
        title: "Simulado",
        old: "Tempo e formato genéricos",
        ours: "Composição e tempo oficiais de cada certificação, igual à prova real",
      },
    ],
  },
  map: {
    tag: "mapa",
    title: "Estude pelo peso de cada domínio",
    label: "Mapa da prova · Security+ SY0-701",
    source: "Peso de cada domínio segundo os objetivos de exame publicados pela CompTIA.",
    domains: [
      { id: "1.0", pct: 12, name: "Conceitos gerais de segurança" },
      { id: "2.0", pct: 22, name: "Ameaças, vulnerabilidades e mitigações" },
      { id: "3.0", pct: 18, name: "Arquitetura de segurança" },
      { id: "4.0", pct: 28, name: "Operações de segurança" },
      { id: "5.0", pct: 20, name: "Gestão e supervisão do programa de segurança" },
    ],
    focus: "Onde focar primeiro: Operações de segurança vale 28% da prova.",
  },
  packages: {
    tag: "pacotes",
    kicker: "Pacotes",
    title: "Três pacotes por certificação",
    sub: "Você compra por certificação. Os valores ficam na página de cada uma.",
    included: "Incluído",
    notIncluded: "Não incluído",
    plans: [
      { name: "Simulado", level: "Nível 1", base: "Inclui:", desc: "Para medir o seu nível com a prova cronometrada.", includes: 2 },
      { name: "Estudo Completo", level: "Nível 2", base: "Tudo do Simulado, mais:", desc: "Para estudar de ponta a ponta, do treino ao simulado.", includes: 5 },
      { name: "Full + Mentoria", level: "Nível 3", base: "Tudo do Estudo Completo, mais:", desc: "Para quem quer acompanhamento direto do especialista.", includes: 7 },
    ],
    // Cartões em destaque (pedido do usuário, 17/11/2026). "Recomendado" é recomendação nossa, não número de vendas.
    featured: 1,
    featuredLabel: "Recomendado",
    priceNote: "Valor na página de cada certificação",
    cta: "Escolher certificação",
    features: [
      "Simulados cronometrados com a composição e o tempo da prova oficial",
      "Gabarito comentado e desempenho por domínio de cada simulado",
      "Banco de questões em modo treino, com explicação por alternativa",
      "PBQs interativas fora do simulado",
      "Progresso por domínio ao longo do tempo",
      "Comunidade no Discord ou Telegram",
      "Chat individual com o especialista, até 10 perguntas por mês",
    ],
  },
  faq: {
    tag: "faq",
    title: "Perguntas frequentes",
    sub: "PBQs, simulados, idiomas, compra por certificação e vínculo com as certificadoras.",
    items: [
      {
        q: "Os PBQs simulam um ambiente real, com terminal ou máquina virtual de verdade?",
        a: "Não. São simulações fechadas com comandos e telas pré-definidos para cada questão, sem precisar de infraestrutura pesada, focando no raciocínio, igual ao que acontece na prova oficial.",
      },
      {
        q: "O simulado é igual à prova oficial de cada certificação?",
        a: "Reproduzimos a composição e o tempo oficiais de cada prova (ex.: 78 questões de múltipla escolha + 2 a 4 PBQs em 90 minutos na Security+ SY0-701), seguindo o blueprint publicado pela certificadora.",
      },
      {
        q: "Todas as certificações terão PT-BR e EN-US?",
        a: "Sim. Toda certificação do catálogo terá simulados e conteúdo nos dois idiomas: resumos, questões, explicações e PBQs, com alternância direta na tela.",
      },
      {
        q: "Como sei quais certificações já estão disponíveis e quais vêm a seguir?",
        a: "O catálogo mostra o status de cada uma: Disponível agora ou Em breve (roadmap). As disponíveis levam direto aos pacotes e simulados.",
      },
      {
        q: "Preciso comprar todas as certificações de uma vez?",
        a: "Não. Cada certificação é vendida separadamente, em três pacotes: Simulado, Estudo Completo e Full + Mentoria.",
      },
      {
        q: "A The Lords Academy é afiliada às certificadoras (CompTIA, Cisco, Microsoft, Veeam)?",
        a: "Não. Usamos os objetivos de exame publicados publicamente por cada certificadora como referência de estrutura e peso por domínio, sem vínculo oficial com nenhuma delas.",
      },
    ],
  },
  footer: {
    navLabel: "Links do rodapé",
    disclaimer:
      "The Lords Academy não é afiliada, patrocinada ou endossada pela CompTIA, ISC², Cisco, Microsoft, Amazon ou Veeam. ISC² é marca da ISC2, Inc.; Amazon e AWS são marcas da Amazon.com, Inc. ou de suas afiliadas. CompTIA Security+, CompTIA CySA+ e CompTIA PenTest+ são marcas da CompTIA; Cisco CCNA é marca da Cisco; Microsoft Azure Fundamentals (AZ-900) é marca da Microsoft; Veeam Certified Engineer (VMCE) é marca da Veeam. Os nomes e objetivos de exame citados nesta página são informações publicadas publicamente pelas respectivas certificadoras, usadas aqui apenas como referência de estrutura de estudo. © 2026 The Lords Academy.",
  },
};

export type SiteCopy = typeof pt;

const en: SiteCopy = {
  skip: "Skip to content",
  nav: {
    home: "Home",
    how: "How it works",
    packages: "Packages",
    certs: "Certifications",
    faq: "Questions",
    map: "Exam map",
    allCerts: "See all certifications",
    soon: "coming soon",
    lang: "Language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  langToggle: "EN ⇄ PT",
  clientArea: "Client Area",
  cta: "See certifications",
  availableTag: "Available",
  bf: { label: "Black Friday", date: "27.11", sr: "Black Friday on November 27." },
  hero: {
    eyebrow: "International security and IT certifications",
    titleLead: "Explained questions, PBQs, practice exams",
    titleEmphasis: "and a complete summary.",
    sub: "Practice with an explanation for every option and take timed practice exams, in Portuguese and English.",
    ctaPrimary: "See certifications",
    ctaSecondary: "See how it works",
  },
  quiz: {
    header: "Exam · Security+ SY0-701",
    time: "Time",
    progress: "Question 12 of 78",
    domain: "Domain 2.0 · Threats",
    question:
      "An employee gets an email that imitates the bank and asks for the password through a link. Which attack is this?",
    options: ["Vishing", "Phishing", "Smishing", "Pharming"],
    correct: 1,
    idle: "Pick an option. The explanation shows up here.",
    right: "Correct.",
    wrong: "Incorrect.",
    whyRight: "Why it is correct",
    whyWrong: "Why it is wrong",
    wouldBe: "It would be correct if",
    explanations: [
      {
        why: "Vishing is the scam done by phone call or voice message. Here the contact came by email.",
        wouldBe: "someone called the employee pretending to be the bank and asked for the password over the phone.",
      },
      {
        why: "Phishing is the email that poses as someone trusted, like the bank, to steal data. The fake email and the link asking for the password are exactly that.",
        wouldBe: "",
      },
      {
        why: "Smishing is the same scam done by text message. Here the message came by email.",
        wouldBe: "the employee got a text message imitating the bank with a link asking for the password.",
      },
      {
        why: "Pharming sends people to a fake site even when they type the right address, through tampered DNS or an altered hosts file. Here nobody touched the address: the scam came in an email.",
        wouldBe: "the employee typed the bank's address in the browser and landed on a fake site asking for the password.",
      },
    ],
    mode: "Practice mode: change your answer anytime",
    link: "See how it works",
    badges: ["Explanation on every option", "Real exam timing", "PT-BR and EN-US"],
  },
  stats: [
    { n: "7", label: "certifications in the catalog" },
    { n: "3", label: "modules: summaries, exams and PBQs" },
    { n: "2", label: "languages: PT-BR and EN-US" },
    { n: "3", label: "packages per certification" },
  ],
  tags: ["PT-BR", "EN-US", "PBQ", "BLUEPRINT", "PRACTICE", "EXAM"],
  quality: {
    tag: "qualidade",
    title: "What you get in every certification",
    question: "A company wants access denied even if a password leaks. Which control adds that protection?",
    options: [
      "Longer password policy",
      "Multifactor authentication (MFA)",
      "Password rotation every 30 days",
      "CAPTCHA on login",
    ],
    correct: 1,
    wrongPick: 2,
    wrongLabel: "Why it is wrong",
    note: "If the password leaks today, it still works until the change.",
    wouldLabel: "It would be right if the question were",
    wouldQuestion: "Which practice limits how long a leaked password keeps working?",
    cardTitle: "Every mistake becomes two lessons",
    cardSub: "Why the option is wrong and which question would make it right. If the real exam changes the wording, you still recognize the question.",
    items: [
      { kind: "summary", big: "", text: "Complete explained summary, from zero to exam level" },
      { kind: "time", big: "", text: "Practice exams in each exam's official time and mix" },
      { kind: "lang", big: "PT ⇄ EN", text: "Study in Portuguese, take the exam in English" },
      { kind: "terminal", big: "", text: "PBQs in the browser, no virtual machine" },
      { kind: "domains", big: "", text: "Score by domain" },
    ],
  },
  catalog: {
    tag: "certificacoes",
    kicker: "Certification catalog",
    title: "Certifications",
    searchLabel: "Search certification",
    searchPlaceholder: "SY0-701, CCNA, AZ-900...",
    certifierLabel: "Certifier",
    statusLabel: "Status",
    all: "All",
    available: "Available",
    soon: "Coming soon",
    count: (n: number, total: number) => `${n} of ${total} certifications`,
    legendAvailable: "Available now",
    legendSoon: "Coming soon (roadmap)",
    statusAvailable: "Available now",
    statusSoon: "Coming soon",
    groups: { security: "Security", network: "Networking", cloud: "Cloud and infrastructure" },
    action: "See packages and exams",
    empty: "No certification found with these filters. Try another code or clear the search.",
    clear: "Clear filters",
  },
  how: {
    tag: "como-funciona",
    title: "See how you will study",
    tabs: {
      summaries: {
        label: "Summaries",
        lead: "One chapter per official domain. Track your progress and switch languages without losing your page.",
        header: "Summaries · Security+ SY0-701",
      },
      explained: {
        label: "Explained Summary",
        lead: "Every topic with a real use case and commented commands, parameter by parameter.",
        header: "Explained Summary · CySA+ CS0-004",
      },
      exams: {
        label: "Exams",
        lead: "Same time and same mix as the real exam. At the end, your score by domain.",
        header: "Exams · Security+ SY0-701",
      },
      pbqs: {
        label: "PBQs",
        lead: "The exam's hands-on question: you act on a scene, right in the browser.",
        header: "PBQs · Security+ SY0-701",
      },
    },
    chapters: ["1.0 Concepts", "2.0 Threats", "3.0 Architecture", "4.0 Operations", "5.0 Management"],
    chapterTitle: "2.4 Access attacks",
    chapterBody:
      "Brute force, password spraying and credential stuffing differ by attempt pattern: same account vs. same password across accounts vs. reused leaked credentials...",
    progress: "Your progress: 38%",
    pages: [
      { src: "/amostras/cysa-indice.png", w: 710, h: 654, label: "Index", alt: "Index of the CySA+ CS0-004 summary, with the objectives of the four domains and the page of each lesson" },
      { src: "/amostras/cysa-bloco-1.png", w: 669, h: 870, label: "Block 1", alt: "Block 1, AI fundamentals for the SOC: core terms and a practical application with commented commands" },
      { src: "/amostras/cysa-bloco-7.png", w: 670, h: 751, label: "Block 7", alt: "Block 7, SLA, SLO and change management: concepts, practical application, commented command and example" },
    ],
    pagesHint: "Open a page to read it at full size. Sample pages are in Portuguese.",
    pageOpen: "Open page",
    pageClose: "Close page",
    examProgress: "Question 51 of 78",
    examTime: "Time",
    terminal: "Terminal",
    topology: "Topology",
    dragDrop: "Drag and drop",
    config: "Configuration",
    oldWay: "The old way:",
    ourWay: "With The Lords Academy:",
    // Comparativo movido de Pacotes para Como funciona (pedido do usuário, 17/11/2026).
    compare: [
      {
        title: "Complete Summary",
        old: "Loose theory, no examples or commands",
        ours: "From zero to exam level: every topic with a real use case, the tools used, and real commented commands, parameter by parameter",
      },
      {
        title: "Error explanation",
        old: "Just the answer key, no context",
        ours: "Why the option is wrong and which question would make it right",
      },
      { title: "PBQ", old: "Recorded video, no practice", ours: "Interactive terminal and topology simulation" },
      {
        title: "Exam",
        old: "Generic time and format",
        ours: "Each certification's official composition and time, like the real exam",
      },
    ],
  },
  map: {
    tag: "mapa",
    title: "Study by the weight of each domain",
    label: "Exam map · Security+ SY0-701",
    source: "Weight of each domain according to the exam objectives published by CompTIA.",
    domains: [
      { id: "1.0", pct: 12, name: "General security concepts" },
      { id: "2.0", pct: 22, name: "Threats, vulnerabilities and mitigations" },
      { id: "3.0", pct: 18, name: "Security architecture" },
      { id: "4.0", pct: 28, name: "Security operations" },
      { id: "5.0", pct: 20, name: "Security program management and oversight" },
    ],
    focus: "Where to focus first: Security Operations is 28% of the exam.",
  },
  packages: {
    tag: "pacotes",
    kicker: "Packages",
    title: "Three packages per certification",
    sub: "You buy per certification. Prices are on each one's page.",
    included: "Included",
    notIncluded: "Not included",
    plans: [
      { name: "Exam", level: "Level 1", base: "Includes:", desc: "To measure your level with the timed exam.", includes: 2 },
      { name: "Full Study", level: "Level 2", base: "Everything in Exam, plus:", desc: "To study end to end, from practice to the exam.", includes: 5 },
      { name: "Full + Mentoring", level: "Level 3", base: "Everything in Full Study, plus:", desc: "For those who want direct guidance from the expert.", includes: 7 },
    ],
    featured: 1,
    featuredLabel: "Recommended",
    priceNote: "Price on each certification's page",
    cta: "Choose a certification",
    features: [
      "Timed exams with the official exam's composition and time",
      "Commented answer key and per-domain performance for each exam",
      "Practice-mode question bank, with an explanation for each option",
      "Interactive PBQs outside the exam",
      "Progress by domain over time",
      "Discord or Telegram community",
      "One-on-one chat with the expert, up to 10 questions per month",
    ],
  },
  faq: {
    tag: "faq",
    title: "Frequently asked questions",
    sub: "PBQs, exams, languages, buying per certification and ties to the certifiers.",
    items: [
      {
        q: "Do PBQs simulate a real environment, with a real terminal or virtual machine?",
        a: "No. They are closed simulations with commands and screens predefined for each question, with no heavy infrastructure, focused on reasoning, just like the official exam.",
      },
      {
        q: "Is the exam the same as each certification's official exam?",
        a: "We reproduce each exam's official composition and time (e.g. 78 multiple-choice questions + 2 to 4 PBQs in 90 minutes on Security+ SY0-701), following the blueprint published by the certifier.",
      },
      {
        q: "Will every certification have PT-BR and EN-US?",
        a: "Yes. Every certification in the catalog will have exams and content in both languages: summaries, questions, explanations and PBQs, with direct switching on screen.",
      },
      {
        q: "How do I know which certifications are available and which come next?",
        a: "The catalog shows each one's status: Available now or Coming soon (roadmap). Available ones take you straight to the packages and exams.",
      },
      {
        q: "Do I need to buy all certifications at once?",
        a: "No. Each certification is sold separately, in three packages: Exam, Full Study and Full + Mentoring.",
      },
      {
        q: "Is The Lords Academy affiliated with the certifiers (CompTIA, Cisco, Microsoft, Veeam)?",
        a: "No. We use the exam objectives publicly published by each certifier as a reference for structure and weight by domain, with no official affiliation with any of them.",
      },
    ],
  },
  footer: {
    navLabel: "Footer links",
    disclaimer:
      "The Lords Academy is not affiliated with, sponsored by or endorsed by CompTIA, ISC², Cisco, Microsoft, Amazon or Veeam. ISC² is a trademark of ISC2, Inc.; Amazon and AWS are trademarks of Amazon.com, Inc. or its affiliates. CompTIA Security+, CompTIA CySA+ and CompTIA PenTest+ are trademarks of CompTIA; Cisco CCNA is a trademark of Cisco; Microsoft Azure Fundamentals (AZ-900) is a trademark of Microsoft; Veeam Certified Engineer (VMCE) is a trademark of Veeam. The exam names and objectives cited on this page are information publicly published by the respective certifiers, used here only as a reference for study structure. © 2026 The Lords Academy.",
  },
};

export const COPY: Record<Lang, SiteCopy> = { pt, en };

/** Filters the catalog by free-text query, certifier and status. */
export function filterCerts(
  certs: Cert[],
  { query, certifier, status }: { query: string; certifier: Certifier | "all"; status: CertStatus | "all" },
): Cert[] {
  const q = query.trim().toLowerCase();
  return certs.filter((c) => {
    if (certifier !== "all" && c.certifier !== certifier) return false;
    if (status !== "all" && c.status !== status) return false;
    if (!q) return true;
    return c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q) || c.certifier.toLowerCase().includes(q);
  });
}
