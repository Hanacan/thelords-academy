import type { Bi } from "@/lib/i18n"

/**
 * Todo o texto visível da Home, nos dois idiomas.
 * Regras (lords-brand): sem travessão, sem "dumps", sem preço, desconto ou número inventado.
 */

export const CERT_CODES = ["SY0-701", "CS0-004", "PT0-003", "N10-009", "200-301", "AZ-900", "VMCE"] as const
export type CertCode = (typeof CERT_CODES)[number]

export type Provider = "CompTIA" | "Cisco" | "Microsoft" | "Veeam"
export type CertStatus = "available" | "soon"

export type Cert = {
  code: CertCode
  provider: Provider
  status: CertStatus
  group: "security" | "networking" | "cloud"
  name: string
  desc: Bi
  /** Página da certificação. Hoje aponta para os protótipos antigos; trocar por rotas internas antes de publicar. */
  href?: string
}

export const CERTS: Cert[] = [
  {
    code: "SY0-701",
    provider: "CompTIA",
    status: "available",
    group: "security",
    name: "CompTIA Security+ SY0-701",
    desc: {
      pt: "Resumos, simulados (78 questões + 2 a 4 PBQs, 90 min) e PBQs interativas pelos 5 domínios oficiais.",
      en: "Summaries, exams (78 questions + 2 to 4 PBQs, 90 min) and interactive PBQs across the 5 official domains.",
    },
    href: "https://claude.ai/code/artifact/387ab88f-6bf7-4830-a4ce-39b0bbe9acae",
  },
  {
    code: "CS0-004",
    provider: "CompTIA",
    status: "soon",
    group: "security",
    name: "CompTIA CySA+ (CS0-004)",
    desc: {
      pt: "Análise comportamental de segurança, detecção de ameaças e resposta a incidentes, o próximo passo depois do Security+.",
      en: "Security behavioral analytics, threat detection and incident response, the next step after Security+.",
    },
  },
  {
    code: "PT0-003",
    provider: "CompTIA",
    status: "soon",
    group: "security",
    name: "CompTIA PenTest+ (PT0-003)",
    desc: {
      pt: "Testes de invasão, avaliação de vulnerabilidades e simulações de ataque ofensivo controlado.",
      en: "Penetration testing, vulnerability assessment and controlled offensive attack simulations.",
    },
  },
  {
    code: "N10-009",
    provider: "CompTIA",
    status: "soon",
    group: "networking",
    name: "CompTIA Network+ (N10-009)",
    desc: {
      pt: "Mesma estrutura de resumos, simulados e PBQs, adaptada ao blueprint oficial do Network+.",
      en: "Same structure of summaries, exams and PBQs, adapted to the official Network+ blueprint.",
    },
  },
  {
    code: "200-301",
    provider: "Cisco",
    status: "available",
    group: "networking",
    name: "Cisco CCNA (200-301)",
    desc: {
      pt: "Resumos, simulados (100 a 120 questões + simlets, 120 min) e PBQs interativas pelos 6 domínios oficiais.",
      en: "Summaries, exams (100 to 120 questions + simlets, 120 min) and interactive PBQs across the 6 official domains.",
    },
    href: "https://claude.ai/code/artifact/75274761-0337-485a-82ef-7fd770e16004",
  },
  {
    code: "AZ-900",
    provider: "Microsoft",
    status: "soon",
    group: "cloud",
    name: "Microsoft Azure Fundamentals (AZ-900)",
    desc: {
      pt: "Conceitos de nuvem, serviços do Azure, preços e conformidade, para quem está começando em cloud.",
      en: "Cloud concepts, Azure services, pricing and compliance, for those starting out in cloud.",
    },
  },
  {
    code: "VMCE",
    provider: "Veeam",
    status: "soon",
    group: "cloud",
    name: "Veeam Certified Engineer (VMCE)",
    desc: {
      pt: "Foco em backup, replicação e recuperação de desastres com as soluções Veeam.",
      en: "Focus on backup, replication and disaster recovery with Veeam solutions.",
    },
  },
]

export const CERT_GROUPS: { id: Cert["group"]; label: Bi }[] = [
  { id: "security", label: { pt: "Segurança", en: "Security" } },
  { id: "networking", label: { pt: "Redes", en: "Networking" } },
  { id: "cloud", label: { pt: "Nuvem e infraestrutura", en: "Cloud and infrastructure" } },
]

export const PROVIDERS: Provider[] = ["CompTIA", "Cisco", "Microsoft", "Veeam"]

export const nav = {
  brand: "THE LORDS ACADEMY",
  links: [
    { href: "#top", label: { pt: "Home", en: "Home" } },
    { href: "#como-funciona", label: { pt: "Como funciona", en: "How it works" } },
    { href: "#pacotes", label: { pt: "Pacotes", en: "Packages" } },
    { href: "#faq", label: { pt: "Perguntas", en: "Questions" } },
  ],
  certsMenu: { pt: "Certificações", en: "Certifications" },
  available: { pt: "Disponível", en: "Available" },
  soon: { pt: "Em breve", en: "Coming soon" },
  clientArea: { pt: "Área do Cliente", en: "Client Area" },
  clientAreaTitle: { pt: "Em breve", en: "Coming soon" },
  cta: { pt: "Ver certificações", en: "See certifications" },
  openMenu: { pt: "Abrir menu", en: "Open menu" },
  skip: { pt: "Pular para o conteúdo", en: "Skip to content" },
}

export const hero = {
  eyebrow: { pt: "Certificações internacionais de segurança e TI", en: "International security and IT certifications" },
  h1a: { pt: "Domine sua certificação", en: "Master your certification" },
  h1b: { pt: "antes que a prova te domine.", en: "before the exam masters you." },
  lede: {
    pt: "Resumos, simulados e PBQs para as principais provas de segurança e TI, em PT-BR e EN-US.",
    en: "Summaries, exams and PBQs for the leading security and IT exams, in PT-BR and EN-US.",
  },
  ctaPrimary: { pt: "Ver certificações", en: "See certifications" },
  ctaGhost: { pt: "Ver como funciona", en: "See how it works" },
  stats: [
    { n: 7, label: { pt: "certificações no catálogo", en: "certifications in the catalog" } },
    { n: 3, label: { pt: "módulos: resumo explicado, simulados e PBQs", en: "modules: explained summary, exams and PBQs" } },
    { n: 2, label: { pt: "idiomas: PT-BR e EN-US", en: "languages: PT-BR and EN-US" } },
    { n: 3, label: { pt: "pacotes por certificação", en: "packages per certification" } },
  ],
  pauseMotion: { pt: "Pausar animações", en: "Pause animations" },
  playMotion: { pt: "Retomar animações", en: "Resume animations" },
  tapeA: CERT_CODES.map((c) => c + " ◆ ").join(""),
  tapeB: { pt: "PT-BR ◆ EN-US ◆ PBQ ◆ BLUEPRINT ◆ TREINO ◆ SIMULADO ◆ ", en: "PT-BR ◆ EN-US ◆ PBQ ◆ BLUEPRINT ◆ PRACTICE ◆ EXAM ◆ " },
}

/** Tela de simulado do hero (exemplo real de questão, modo treino). Valores de tela, não estatísticas. */
export const exam = {
  stub: { pt: "Simulado · Security+ SY0-701", en: "Exam · Security+ SY0-701" },
  timerLabel: { pt: "Tempo", en: "Time" },
  timerStart: 74 * 60 + 12,
  current: 12,
  total: 78,
  counter: { pt: "Questão 12 de 78", en: "Question 12 of 78" },
  progressLabel: { pt: "Progresso do simulado", en: "Exam progress" },
  domain: { pt: "Domínio 2.0 · Ameaças", en: "Domain 2.0 · Threats" },
  stem: {
    pt: "Um funcionário recebe um e-mail que imita o banco e pede a senha por um link. Que ataque é esse?",
    en: "An employee gets an email that imitates the bank and asks for the password through a link. Which attack is this?",
  },
  optionsLabel: { pt: "Alternativas", en: "Options" },
  options: [
    { letter: "A", text: { pt: "Vishing", en: "Vishing" }, correct: false },
    { letter: "B", text: { pt: "Phishing", en: "Phishing" }, correct: true },
    { letter: "C", text: { pt: "Smishing", en: "Smishing" }, correct: false },
    { letter: "D", text: { pt: "Pharming", en: "Pharming" }, correct: false },
  ],
  hint: { pt: "Escolha uma alternativa. A explicação aparece aqui.", en: "Pick an option. The explanation shows up here." },
  right: { pt: "Correta.", en: "Correct." },
  wrong: { pt: "Ainda não.", en: "Not quite." },
  why: {
    pt: "Phishing é o e-mail que se passa por alguém confiável para roubar dados. Por SMS seria smishing; por ligação, vishing.",
    en: "Phishing is the email that poses as someone trusted to steal data. By text message it would be smishing; by phone call, vishing.",
  },
  mode: { pt: "Modo treino: troque a resposta quando quiser", en: "Practice mode: change your answer anytime" },
  more: { pt: "Ver como funciona", en: "See how it works" },
}

/** Campanha. Só nome e data: nenhuma oferta inventada. Remover ou trocar a data depois da campanha. */
export const campaign = {
  active: true,
  word: "BLACK FRIDAY",
  date: "27.11",
  srText: { pt: "Black Friday em 27 de novembro.", en: "Black Friday on November 27." },
}

export const catalog = {
  eyebrow: { pt: "Catálogo de certificações", en: "Certification catalog" },
  h2: { pt: "Certificações disponíveis e no roadmap", en: "Certifications available now and on the roadmap" },
  lede: {
    pt: "Resumos, simulados cronometrados e PBQs organizados pelo blueprint oficial de cada prova. Ative uma certificação por vez, com o pacote que fizer sentido pra você.",
    en: "Summaries, timed exams and PBQs organized by each exam's official blueprint. Activate one certification at a time, with the package that makes sense for you.",
  },
  searchLabel: { pt: "Buscar certificação", en: "Search certification" },
  searchPlaceholder: "SY0-701, CCNA, AZ-900...",
  providerLabel: { pt: "Certificadora", en: "Certifier" },
  statusLabel: { pt: "Status", en: "Status" },
  all: { pt: "Todas", en: "All" },
  availableFilter: { pt: "Disponíveis", en: "Available" },
  soonFilter: { pt: "Em breve", en: "Coming soon" },
  countOf: { pt: "de", en: "of" },
  countNoun: { pt: "certificações", en: "certifications" },
  legendAvailable: { pt: "Disponível agora", en: "Available now" },
  legendSoon: { pt: "Em breve (roadmap)", en: "Coming soon (roadmap)" },
  tagAvailable: { pt: "Disponível agora", en: "Available now" },
  tagSoon: { pt: "Em breve", en: "Coming soon" },
  cardCta: { pt: "Ver pacotes e simulados", en: "See packages and exams" },
  empty: {
    pt: "Nenhuma certificação encontrada com esses filtros. Tente outro código ou limpe a busca.",
    en: "No certification found with these filters. Try another code or clear the search.",
  },
  clear: { pt: "Limpar filtros", en: "Clear filters" },
}

export const modules = {
  h2: { pt: "Resumos, simulados e PBQs guiados pelo blueprint oficial", en: "Summaries, exams and PBQs guided by the official blueprint" },
  /** Pesos oficiais dos objetivos de exame CompTIA Security+ SY0-701 (públicos). Somam 100. */
  blueprint: {
    label: { pt: "Mapa da prova · Security+ SY0-701", en: "Exam map · Security+ SY0-701" },
    source: {
      pt: "Peso de cada domínio segundo os objetivos de exame publicados pela CompTIA.",
      en: "Weight of each domain according to the exam objectives published by CompTIA.",
    },
    focus: {
      pt: "Onde focar primeiro: Operações de segurança vale 28% da prova.",
      en: "Where to focus first: Security Operations is 28% of the exam.",
    },
    domains: [
      { n: "1.0", w: 12, short: { pt: "Conceitos", en: "Concepts" }, name: { pt: "Conceitos gerais de segurança", en: "General security concepts" } },
      { n: "2.0", w: 22, short: { pt: "Ameaças", en: "Threats" }, name: { pt: "Ameaças, vulnerabilidades e mitigações", en: "Threats, vulnerabilities and mitigations" } },
      { n: "3.0", w: 18, short: { pt: "Arquitetura", en: "Architecture" }, name: { pt: "Arquitetura de segurança", en: "Security architecture" } },
      { n: "4.0", w: 28, short: { pt: "Operações", en: "Operations" }, name: { pt: "Operações de segurança", en: "Security operations" } },
      { n: "5.0", w: 20, short: { pt: "Gestão", en: "Management" }, name: { pt: "Gestão e supervisão do programa de segurança", en: "Security program management and oversight" } },
    ],
  },
  tabs: [
    {
      id: "resumos",
      label: { pt: "Resumos", en: "Summaries" },
      h3: { pt: "Leitura organizada pelo blueprint oficial", en: "Reading organized by the official blueprint" },
      p: {
        pt: "Cada seção do resumo corresponde a um domínio real do exame, sem depender de decorar um índice próprio. Navegação lateral fixa, marcação de progresso e alternância PT-BR/EN-US sem perder o lugar onde você parou.",
        en: "Each section of the summary maps to a real exam domain, with no index of our own to memorize. Fixed side navigation, progress marking and PT-BR/EN-US switching without losing your place.",
      },
    },
    {
      id: "simulados",
      label: { pt: "Simulados", en: "Exams" },
      h3: { pt: "Igual à prova, no tempo da prova", en: "Like the exam, in exam time" },
      p: {
        pt: "Composição e tempo idênticos aos da prova oficial de cada certificação (ex.: 78 questões + 2 a 4 PBQs em 90 min na Security+ SY0-701), resposta revelada só no relatório final, com desempenho detalhado por domínio ao término.",
        en: "Composition and time identical to each certification's official exam (e.g. 78 questions + 2 to 4 PBQs in 90 min on Security+ SY0-701), answers revealed only in the final report, with detailed per-domain performance at the end.",
      },
    },
    {
      id: "pbqs",
      label: { pt: "PBQs", en: "PBQs" },
      h3: { pt: "Simulação, não decoreba", en: "Simulation, not memorizing" },
      p: {
        pt: "Terminal com comandos reconhecidos, diagramas de rede clicáveis, formulários de configuração. O aluno explora a cena antes de responder, do mesmo jeito que a prova real apresenta.",
        en: "A terminal with recognized commands, clickable network diagrams, configuration forms. The student explores the scene before answering, the same way the real exam presents it.",
      },
    },
  ],
  resumoMock: {
    nav: ["1.0 Conceitos", "2.0 Ameaças", "3.0 Arquitetura", "4.0 Operações", "5.0 Gestão"],
    active: 1,
    h4: { pt: "2.4 Ataques de acesso", en: "2.4 Access attacks" },
    p: {
      pt: "Brute force, password spraying e credential stuffing diferem pelo padrão de tentativas: mesma conta vs. mesma senha em contas diferentes vs. credenciais vazadas reaproveitadas...",
      en: "Brute force, password spraying and credential stuffing differ by attempt pattern: same account vs. same password across accounts vs. reused leaked credentials...",
    },
  },
  simMock: [
    { k: { pt: "Tempo restante", en: "Time left" }, v: "42:18" },
    { k: { pt: "Questão", en: "Question" }, v: "51 / 78" },
    { k: { pt: "PBQ concluídas", en: "PBQs done" }, v: "2 / 3" },
    { k: { pt: "Revisão", en: "Review" }, v: { pt: "ao final", en: "at the end" } },
  ],
  terminal: {
    prompt: "aluno@simulado:~$",
    cmd: "cat /var/log/auth.log",
    out: [
      "Jul 16 10:22:01 sshd[203]: Failed password for root from 203.0.113.44",
      "Jul 16 10:22:03 sshd[203]: Failed password for root from 198.51.100.9",
      "Jul 16 10:22:05 sshd[203]: Failed password for root from 192.0.2.77",
    ],
  },
}

/** Vitrine "Como funciona": junta módulos, PBQs e idiomas. Uma frase por aba; o produto fala. */
export const showcase = {
  h2: { pt: "Veja como você vai estudar", en: "See how you will study" },
  tabs: [
    {
      id: "resumos",
      label: { pt: "Resumos", en: "Summaries" },
      line: {
        pt: "Um capítulo por domínio oficial. Marque o progresso e troque de idioma sem perder a página.",
        en: "One chapter per official domain. Track your progress and switch languages without losing your page.",
      },
    },
    {
      id: "simulados",
      label: { pt: "Simulados", en: "Exams" },
      line: {
        pt: "Mesmo tempo e mesma composição da prova. No fim, seu desempenho por domínio.",
        en: "Same time and same mix as the real exam. At the end, your score by domain.",
      },
    },
    {
      id: "pbqs",
      label: { pt: "PBQs", en: "PBQs" },
      line: {
        pt: "A questão prática da prova: você age sobre uma cena, direto no navegador.",
        en: "The exam's hands-on question: you act on a scene, right in the browser.",
      },
    },
  ],
  langLabel: { pt: "Idioma da tela", en: "Screen language" },
  progressLabel: { pt: "Seu progresso", en: "Your progress" },
  question: { pt: "Questão 51 de 78", en: "Question 51 of 78" },
  timeLeft: { pt: "Tempo", en: "Time" },
}

/** Selos que flutuam em volta da questão do hero. Só fatos do produto. */
export const heroChips = [
  { icon: "check" as const, label: { pt: "Explicação em cada alternativa", en: "Explanation on every option" } },
  { icon: "timer" as const, label: { pt: "Tempo da prova real", en: "Real exam timing" } },
  { icon: "lang" as const, label: { pt: "PT-BR e EN-US", en: "PT-BR and EN-US" } },
]

/** Grade de qualidade logo após o hero: quadrados com uma ideia cada, quase sem texto. */
export const quality = {
  h2: { pt: "Tudo o que você precisa para a prova", en: "Everything you need for the exam" },
  tiles: {
    explain: {
      title: { pt: "Por que cada alternativa erra", en: "Why each option is wrong" },
      why: { pt: "Se a senha vazar hoje, ela ainda vale até a troca.", en: "If the password leaks today, it still works until the change." },
    },
    real: { big: "90 min", title: { pt: "Security+ no tempo e na composição da prova oficial", en: "Security+ in official exam time and mix" } },
    lang: { big: "PT ⇄ EN", title: { pt: "Estude em português, faça a prova em inglês", en: "Study in Portuguese, take the exam in English" } },
    pbq: { title: { pt: "PBQs no navegador, sem máquina virtual", en: "PBQs in the browser, no virtual machine" } },
    report: { title: { pt: "Desempenho por domínio", en: "Score by domain" } },
  },
}

/** Bloco do mapa da prova como seção própria. */
export const examMap = {
  h2: { pt: "Estude pelo peso de cada domínio", en: "Study by the weight of each domain" },
}

export const pbqs = {
  eyebrow: { pt: "PBQs", en: "PBQs" },
  h2: { pt: "Como funcionam as PBQs", en: "How PBQs work" },
  lede: {
    pt: "PBQ é a questão prática da prova: em vez de escolher uma alternativa, você age sobre uma cena. Aqui cada PBQ roda direto no navegador, sem máquina virtual.",
    en: "A PBQ is the exam's hands-on question: instead of picking an option, you act on a scene. Here each PBQ runs right in the browser, with no virtual machine.",
  },
  cards: [
    {
      kind: "terminal" as const,
      h3: { pt: "Terminal", en: "Terminal" },
      p: {
        pt: "Digite comandos reconhecidos e leia a saída: logs, configurações, processos. Comando fora da lista responde como um terminal limitado.",
        en: "Type recognized commands and read the output: logs, settings, processes. A command outside the list answers like a restricted terminal.",
      },
    },
    {
      kind: "topology" as const,
      h3: { pt: "Topologia", en: "Topology" },
      p: {
        pt: "Clique em firewall, servidor ou switch para abrir o log ou a regra daquele equipamento e investigar a cena.",
        en: "Click a firewall, server or switch to open that device's log or rule and investigate the scene.",
      },
    },
    {
      kind: "dragdrop" as const,
      h3: { pt: "Arrastar e soltar", en: "Drag and drop" },
      p: {
        pt: "Classifique itens em categorias, como tipo de ataque, tipo de controle ou camada de rede.",
        en: "Sort items into categories, such as attack type, control type or network layer.",
      },
    },
    {
      kind: "form" as const,
      h3: { pt: "Configuração", en: "Configuration" },
      p: {
        pt: "Preencha campos e listas de uma tela simulada, como a regra de um firewall ou uma política de acesso.",
        en: "Fill in fields and lists on a simulated screen, such as a firewall rule or an access policy.",
      },
    },
  ],
  notes: [
    {
      h4: { pt: "Como corrigimos", en: "How we grade" },
      p: {
        pt: "A nota considera a resposta final: o que você escolheu, soltou ou digitou ao concluir. O caminho que você explorou antes não conta contra você.",
        en: "Grading looks at your final answer: what you chose, dropped or typed when you finish. The path you explored before does not count against you.",
      },
    },
    {
      h4: { pt: "Uma interface, todas as provas", en: "One interface, every exam" },
      p: {
        pt: "Os mesmos formatos servem a todas as certificações. Muda a cena, não o jeito de resolver: você aprende a interface uma vez.",
        en: "The same formats serve every certification. The scene changes, not the way you solve it: you learn the interface once.",
      },
    },
  ],
}

export const languages = {
  eyebrow: { pt: "Idiomas", en: "Languages" },
  h2: { pt: "PT-BR e EN-US, lado a lado", en: "PT-BR and EN-US, side by side" },
  lede: {
    pt: "Toda certificação do catálogo terá simulados e conteúdo nos dois idiomas. Estude em português e treine no idioma em que você vai prestar a prova.",
    en: "Every certification in the catalog will have exams and content in both languages. Study in Portuguese and practice in the language you will take the exam in.",
  },
  panels: [
    {
      lang: "pt-BR",
      chip: "PT-BR",
      q: "Uma empresa quer negar o acesso mesmo que uma senha vaze. Qual controle adiciona essa proteção?",
      opts: ["Política de senhas mais longas", "Autenticação multifator (MFA)", "Troca de senha a cada 30 dias", "CAPTCHA no login"],
      correct: 1,
      why: "com um segundo fator, a senha sozinha não basta para entrar.",
    },
    {
      lang: "en-US",
      chip: "EN-US",
      q: "A company wants access denied even if a password leaks. Which control adds that protection?",
      opts: ["Longer password policy", "Multifactor authentication (MFA)", "Password rotation every 30 days", "CAPTCHA on login"],
      correct: 1,
      why: "with a second factor, the password alone is not enough to sign in.",
    },
  ],
  strip: [
    { pt: "Resumos", en: "Summaries" },
    { pt: "Enunciados", en: "Question stems" },
    { pt: "Alternativas", en: "Options" },
    { pt: "Explicações", en: "Explanations" },
    { pt: "PBQs", en: "PBQs" },
    { pt: "Interface", en: "Interface" },
  ],
}

export const demo = {
  h2: { pt: "Experimente uma questão de verdade", en: "Try a real question" },
  note: {
    pt: "Exemplo baseado na CompTIA Security+ SY0-701. Cada certificação segue esse mesmo padrão de treino.",
    en: "Example based on CompTIA Security+ SY0-701. Every certification follows this same practice pattern.",
  },
  modeLabel: { pt: "Modo de estudo", en: "Study mode" },
  modeTreino: { pt: "Treino", en: "Practice" },
  modeSimulado: { pt: "Simulado", en: "Exam" },
  domain: { pt: "Domínio 2.0 · Ameaças e Vulnerabilidades", en: "Domain 2.0 · Threats and Vulnerabilities" },
  stem: {
    pt: "Um analista percebe múltiplas tentativas de login malsucedidas para a mesma conta, vindas de IPs diferentes, em um curto intervalo de tempo. Qual ataque isso mais provavelmente representa?",
    en: "An analyst notices multiple failed login attempts for the same account, coming from different IPs, within a short time. Which attack does this most likely represent?",
  },
  options: [
    {
      letter: "A",
      text: { pt: "Password spraying", en: "Password spraying" },
      correct: false,
      why: {
        pt: "password spraying testa poucas senhas comuns contra muitas contas diferentes, o oposto do padrão aqui, que é várias tentativas na mesma conta.",
        en: "password spraying tries a few common passwords against many different accounts, the opposite of the pattern here, which is many attempts on the same account.",
      },
      hypo: {
        pt: "Seria a certa se: o log mostrasse a mesma senha testada em contas diferentes, não várias tentativas na mesma conta.",
        en: "It would be correct if: the log showed the same password tried across different accounts, not many attempts on one account.",
      },
    },
    {
      letter: "B",
      text: { pt: "SQL injection", en: "SQL injection" },
      correct: false,
      why: {
        pt: "SQL injection explora falhas de validação em consultas de banco de dados. Não tem relação com tentativas de autenticação distribuídas.",
        en: "SQL injection exploits validation flaws in database queries. It has nothing to do with distributed authentication attempts.",
      },
      hypo: {
        pt: "Seria a certa se: o cenário mostrasse payloads suspeitos (ex.: ' OR 1=1--) enviados em campos de formulário.",
        en: "It would be correct if: the scenario showed suspicious payloads (e.g. ' OR 1=1--) sent in form fields.",
      },
    },
    {
      letter: "C",
      text: { pt: "Força bruta distribuída (brute force)", en: "Distributed brute force" },
      correct: true,
      why: {
        pt: "múltiplas tentativas contra a mesma conta, partindo de IPs diferentes, é o padrão clássico de força bruta distribuída. Usar vários IPs evita bloqueios por limite de tentativas.",
        en: "multiple attempts against the same account from different IPs is the classic distributed brute force pattern. Using several IPs avoids lockouts from attempt limits.",
      },
    },
    {
      letter: "D",
      text: { pt: "Man-in-the-middle", en: "Man-in-the-middle" },
      correct: false,
      why: {
        pt: "MITM intercepta tráfego entre duas partes já autenticadas. Não explica múltiplas tentativas de login falhas.",
        en: "MITM intercepts traffic between two already authenticated parties. It does not explain multiple failed login attempts.",
      },
      hypo: {
        pt: "Seria a certa se: o log mostrasse certificados ou tráfego alterado entre cliente e servidor, não tentativas de senha.",
        en: "It would be correct if: the log showed tampered certificates or traffic between client and server, not password attempts.",
      },
    },
  ],
  wrong: { pt: "Errada:", en: "Wrong:" },
  right: { pt: "Correta:", en: "Correct:" },
  simNote: {
    pt: "Modo simulado: resultado e explicações ficam disponíveis somente ao final do simulado.",
    en: "Exam mode: results and explanations are available only at the end of the exam.",
  },
  resumoBtn: { pt: "No resumo: onde estudar isso", en: "In the summary: where to study this" },
  resumoLoc: { pt: "RESUMO · DOMÍNIO 2.0 · SEÇÃO 2.4", en: "SUMMARY · DOMAIN 2.0 · SECTION 2.4" },
  resumoText: {
    pt: "\"Ataques de acesso: brute force, password spraying e credential stuffing: como diferenciar pelo padrão de tentativas nos logs de autenticação.\"",
    en: "\"Access attacks: brute force, password spraying and credential stuffing: how to tell them apart by the attempt pattern in authentication logs.\"",
  },
  resumoOpen: { pt: "Abrir resumo completo", en: "Open full summary" },
  notesBtn: { pt: "Minhas anotações nesta questão", en: "My notes on this question" },
  notesPlaceholder: {
    pt: "Ex.: lembrar: mesma conta + IPs diferentes = brute force; mesma senha + contas diferentes = spraying.",
    en: "E.g. remember: same account + different IPs = brute force; same password + different accounts = spraying.",
  },
}

export type TierId = "s" | "e" | "f"

export const packages = {
  eyebrow: { pt: "Pacotes", en: "Packages" },
  h2: { pt: "Três pacotes por certificação", en: "Three packages per certification" },
  lede: {
    pt: "Você compra por certificação. Os valores ficam na página de cada uma.",
    en: "You buy per certification. Prices are on each one's page.",
  },
  ariaTabs: { pt: "Pacotes", en: "Packages" },
  tiers: [
    {
      id: "s" as TierId,
      name: { pt: "Simulado", en: "Exam" },
      sub: { pt: "Para medir o seu nível com a prova cronometrada.", en: "To measure your level with the timed exam." },
      inc: [true, true, false, false, false, false, false],
    },
    {
      id: "e" as TierId,
      name: { pt: "Estudo Completo", en: "Full Study" },
      sub: { pt: "Para estudar de ponta a ponta, do treino ao simulado.", en: "To study end to end, from practice to the exam." },
      inc: [true, true, true, true, true, false, false],
    },
    {
      id: "f" as TierId,
      name: { pt: "Full + Mentoria", en: "Full + Mentoring" },
      sub: { pt: "Para quem quer acompanhamento direto do especialista.", en: "For those who want direct guidance from the expert." },
      inc: [true, true, true, true, true, true, true],
    },
  ],
  features: [
    { pt: "Simulados cronometrados com a composição e o tempo da prova oficial", en: "Timed exams with the official exam's composition and time" },
    { pt: "Gabarito comentado e desempenho por domínio de cada simulado", en: "Commented answer key and per-domain performance for each exam" },
    { pt: "Banco de questões em modo treino, com explicação por alternativa", en: "Practice-mode question bank, with an explanation for each option" },
    { pt: "PBQs interativas fora do simulado", en: "Interactive PBQs outside the exam" },
    { pt: "Progresso por domínio ao longo do tempo", en: "Progress by domain over time" },
    { pt: "Comunidade no Discord ou Telegram", en: "Discord or Telegram community" },
    { pt: "Chat individual com o especialista, até 10 perguntas por mês", en: "One-on-one chat with the expert, up to 10 questions per month" },
  ],
  included: { pt: "Incluído", en: "Included" },
  notIncluded: { pt: "Não incluído", en: "Not included" },
}

export const compare = {
  h2: { pt: "Do jeito antigo x com The Lords Academy", en: "The old way vs. The Lords Academy" },
  lede: {
    pt: "Decorar a alternativa certa sem entender as outras, travar na primeira PBQ, estudar tudo com o mesmo peso sem saber onde focar. É isso que muda.",
    en: "Memorizing the right option without understanding the others, freezing at the first PBQ, studying everything with the same weight without knowing where to focus. That is what changes.",
  },
  thOld: { pt: "Do jeito antigo", en: "The old way" },
  thNew: { pt: "Com The Lords Academy", en: "With The Lords Academy" },
  rows: [
    {
      k: { pt: "Explicação de erro", en: "Error explanation" },
      old: { pt: "Só o gabarito, sem contexto", en: "Just the answer key, no context" },
      neu: { pt: "Por que cada alternativa erra e quando ela seria a certa", en: "Why each option is wrong and when it would be right" },
    },
    {
      k: { pt: "PBQ", en: "PBQ" },
      old: { pt: "Vídeo gravado, sem prática", en: "Recorded video, no practice" },
      neu: { pt: "Simulação interativa de terminal e topologia", en: "Interactive terminal and topology simulation" },
    },
    {
      k: { pt: "Simulado", en: "Exam" },
      old: { pt: "Tempo e formato genéricos", en: "Generic time and format" },
      neu: { pt: "Composição e tempo oficiais de cada certificação, igual à prova real", en: "Each certification's official composition and time, like the real exam" },
    },
    {
      k: { pt: "Progresso", en: "Progress" },
      old: { pt: "Uma nota geral no final", en: "One overall score at the end" },
      neu: { pt: "Pontos fortes e fracos por domínio oficial", en: "Strengths and weaknesses by official domain" },
    },
    {
      k: { pt: "Idioma", en: "Language" },
      old: { pt: "Um idioma só", en: "One language only" },
      neu: { pt: "PT-BR e EN-US lado a lado", en: "PT-BR and EN-US side by side" },
    },
  ],
}

export const testimonials = {
  eyebrow: { pt: "Depoimentos ilustrativos", en: "Illustrative testimonials" },
  h2: { pt: "O que muda para quem estuda assim", en: "What changes for those who study this way" },
  note: {
    pt: "Ainda não temos alunos matriculados na plataforma. Os cards abaixo ilustram o tipo de resultado que o método busca entregar e serão substituídos por relatos reais assim que a The Lords Academy for lançada.",
    en: "We do not have enrolled students yet. The cards below illustrate the kind of result the method aims for and will be replaced by real accounts as soon as The Lords Academy launches.",
  },
  prev: { pt: "Depoimento anterior", en: "Previous testimonial" },
  next: { pt: "Próximo depoimento", en: "Next testimonial" },
  goTo: { pt: "Ir para depoimento", en: "Go to testimonial" },
  items: [
    {
      quote: {
        pt: "Antes eu só decorava a alternativa certa. Agora entendo por que as outras três estão erradas, e isso mudou como eu estudo.",
        en: "I used to just memorize the right option. Now I understand why the other three are wrong, and that changed how I study.",
      },
      meta: { pt: "ALUNO EM PREPARAÇÃO (ILUSTRATIVO)", en: "STUDENT IN PREPARATION (ILLUSTRATIVE)" },
    },
    {
      quote: {
        pt: "A primeira PBQ que eu vi foi direto na prova real. Queria ter treinado esse tipo de tela antes do dia da prova.",
        en: "The first PBQ I ever saw was in the real exam. I wish I had practiced that kind of screen before exam day.",
      },
      meta: { pt: "RELATO COMUM ENTRE CANDIDATOS (ILUSTRATIVO)", en: "COMMON ACCOUNT AMONG CANDIDATES (ILLUSTRATIVE)" },
    },
    {
      quote: {
        pt: "Saber que um domínio específico valia quase 30% da prova mudou completamente onde eu focava meu tempo de estudo.",
        en: "Knowing that one specific domain was worth almost 30% of the exam completely changed where I focused my study time.",
      },
      meta: { pt: "ALUNO EM PREPARAÇÃO (ILUSTRATIVO)", en: "STUDENT IN PREPARATION (ILLUSTRATIVE)" },
    },
    {
      quote: {
        pt: "Estudar em português e treinar em inglês ao mesmo tempo fez diferença na hora de entender as questões no dia da prova.",
        en: "Studying in Portuguese and practicing in English at the same time made a difference in understanding the questions on exam day.",
      },
      meta: { pt: "ALUNO EM PREPARAÇÃO (ILUSTRATIVO)", en: "STUDENT IN PREPARATION (ILLUSTRATIVE)" },
    },
  ],
}

export const faq = {
  h2: { pt: "Perguntas frequentes", en: "Frequently asked questions" },
  topics: {
    pt: "PBQs, simulados, idiomas, compra por certificação e vínculo com as certificadoras.",
    en: "PBQs, exams, languages, buying per certification and ties to the certifiers.",
  },
  items: [
    {
      q: { pt: "Os PBQs simulam um ambiente real, com terminal ou máquina virtual de verdade?", en: "Do PBQs simulate a real environment, with a real terminal or virtual machine?" },
      a: {
        pt: "Não. São simulações fechadas com comandos e telas pré-definidos para cada questão, sem precisar de infraestrutura pesada, focando no raciocínio, igual ao que acontece na prova oficial.",
        en: "No. They are closed simulations with commands and screens predefined for each question, with no heavy infrastructure, focused on reasoning, just like the official exam.",
      },
    },
    {
      q: { pt: "O simulado é igual à prova oficial de cada certificação?", en: "Is the exam the same as each certification's official exam?" },
      a: {
        pt: "Reproduzimos a composição e o tempo oficiais de cada prova (ex.: 78 questões de múltipla escolha + 2 a 4 PBQs em 90 minutos na Security+ SY0-701), seguindo o blueprint publicado pela certificadora.",
        en: "We reproduce each exam's official composition and time (e.g. 78 multiple-choice questions + 2 to 4 PBQs in 90 minutes on Security+ SY0-701), following the blueprint published by the certifier.",
      },
    },
    {
      q: { pt: "Todas as certificações terão PT-BR e EN-US?", en: "Will every certification have PT-BR and EN-US?" },
      a: {
        pt: "Sim. Toda certificação do catálogo terá simulados e conteúdo nos dois idiomas: resumos, questões, explicações e PBQs, com alternância direta na tela.",
        en: "Yes. Every certification in the catalog will have exams and content in both languages: summaries, questions, explanations and PBQs, with direct switching on screen.",
      },
    },
    {
      q: { pt: "Como sei quais certificações já estão disponíveis e quais vêm a seguir?", en: "How do I know which certifications are available and which come next?" },
      a: {
        pt: "O catálogo mostra o status de cada uma: Disponível agora ou Em breve (roadmap). As disponíveis levam direto aos pacotes e simulados.",
        en: "The catalog shows each one's status: Available now or Coming soon (roadmap). Available ones take you straight to the packages and exams.",
      },
    },
    {
      q: { pt: "Preciso comprar todas as certificações de uma vez?", en: "Do I need to buy all certifications at once?" },
      a: {
        pt: "Não. Cada certificação é vendida separadamente, em três pacotes: Simulado, Estudo Completo e Full + Mentoria.",
        en: "No. Each certification is sold separately, in three packages: Exam, Full Study and Full + Mentoring.",
      },
    },
    {
      q: {
        pt: "A The Lords Academy é afiliada às certificadoras (CompTIA, Cisco, Microsoft, Veeam)?",
        en: "Is The Lords Academy affiliated with the certifiers (CompTIA, Cisco, Microsoft, Veeam)?",
      },
      a: {
        pt: "Não. Usamos os objetivos de exame publicados publicamente por cada certificadora como referência de estrutura e peso por domínio, sem vínculo oficial com nenhuma delas.",
        en: "No. We use the exam objectives publicly published by each certifier as a reference for structure and weight by domain, with no official affiliation with any of them.",
      },
    },
  ],
}

export const cta = {
  h2: { pt: "Escolha sua certificação e veja o que cada pacote inclui", en: "Choose your certification and see what each package includes" },
  listLabel: { pt: "Certificações do catálogo", en: "Catalog certifications" },
  btn: { pt: "Ver certificações", en: "See certifications" },
}

export const footer = {
  links: [
    { href: "#certificacoes", label: { pt: "Certificações", en: "Certifications" } },
    { href: "#como-funciona", label: { pt: "Como funciona", en: "How it works" } },
    { href: "#mapa", label: { pt: "Mapa da prova", en: "Exam map" } },
    { href: "#pacotes", label: { pt: "Pacotes", en: "Packages" } },
    { href: "#faq", label: { pt: "Perguntas", en: "Questions" } },
  ],
  disclaimer: {
    pt: "The Lords Academy não é afiliada, patrocinada ou endossada pela CompTIA, Cisco, Microsoft ou Veeam. CompTIA Security+, CompTIA CySA+ e CompTIA PenTest+ são marcas da CompTIA; Cisco CCNA é marca da Cisco; Microsoft Azure Fundamentals (AZ-900) é marca da Microsoft; Veeam Certified Engineer (VMCE) é marca da Veeam. Os nomes e objetivos de exame citados nesta página são informações publicadas publicamente pelas respectivas certificadoras, usadas aqui apenas como referência de estrutura de estudo. © 2026 The Lords Academy.",
    en: "The Lords Academy is not affiliated with, sponsored by or endorsed by CompTIA, Cisco, Microsoft or Veeam. CompTIA Security+, CompTIA CySA+ and CompTIA PenTest+ are trademarks of CompTIA; Cisco CCNA is a trademark of Cisco; Microsoft Azure Fundamentals (AZ-900) is a trademark of Microsoft; Veeam Certified Engineer (VMCE) is a trademark of Veeam. The exam names and objectives cited on this page are information publicly published by the respective certifiers, used here only as a reference for study structure. © 2026 The Lords Academy.",
  },
}
