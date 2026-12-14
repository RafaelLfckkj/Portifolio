"use client";

import {
  createContext,
  Fragment,
  ReactNode,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

export type Lang = "pt" | "en";
export type Bilingual = Record<Lang, string>;

/** Atalho pra textos iguais nos dois idiomas */
export const same = (texto: string): Bilingual => ({ pt: texto, en: texto });

/** Transforma "texto **destaque** texto" em JSX com <span> colorido */
export function rich(texto: string, className = "text-principal") {
  return texto.split("**").map((parte, i) =>
    i % 2 === 1 ? (
      <span key={i} className={className}>
        {parte}
      </span>
    ) : (
      <Fragment key={i}>{parte}</Fragment>
    )
  );
}

/* ------------------------------------------------------------------ */
/* DICIONÁRIO                                                          */
/* ------------------------------------------------------------------ */

const pt = {
  home: {
    hello: "Olá, eu me chamo",
    typed: [
      "Técnico em TI",
      "Ciência da Computação",
      "Desenvolvedor Full-Stack",
      "CyberSecurity",
      "Cloud Computing",
      "Sempre em foco!",
    ],
    viewProjects: "Ver Projetos",
    talkToMe: "Fale Comigo",
    avatarAlt: "Foto de perfil do Rafael",
    codingAlt: "Pessoa programando em um computador",
    aboutTitle: "Um Pouco Mais Sobre mim",
    about1:
      "**Me apaixonei** pela tecnologia desde criança, e sigo sempre em busca de aprender **novas tecnologias** e coisas diferentes.",
    about2:
      "**Hoje o foco é** me aprofundar em **Cloud Computing** e **CyberSegurança** para, futuramente, me tornar um **Cloud Engineer** ou **CyberSecurity**. 💻",
    about3:
      "**Fora do código**, música e videogame são **meus momentos** de recarregar as energias, e acabam sendo grande fonte de inspiração pra **manter a criatividade** e o foco nos projetos que desenvolvo. 🤘🏽",
  },
  about: {
    whoAmI: "Quem sou eu?",
    headline:
      "Técnico em T.I **Graduando** em Ciência da Computação e **Apaixonado por Tecnologia**",
    bio1: "Tenho 18 anos, sou estudante de Ciência da Computação **(3/8)** e formado em TI pelo **UNASP**. Estou me especializando em Java, Spring Boot, Next.js, TypeScript e SQL, com o objetivo de atuar como desenvolvedor **Full-Stack** com interesse crescente em Cloud Computing.",
    bio2: "**Sou apaixonado** por tecnologia, animes e jogos, e estou sempre buscando expandir meus horizontes: estudo **inglês e espanhol** para me preparar para oportunidades **globais**, e estou aberto a oportunidades **internacionais**.",
    bio3: "Também atuo como **voluntário** na área de **mídia** da minha igreja, onde desenvolvo proatividade, trabalho em equipe e **responsabilidade** no dia a dia.",
    skills: "Habilidades",
    others: "Outros",
    certificates: "Certificados",
    career: "Carreira",
    contributions: "Minhas **Contribuições**",
  },
  projects: {
    title: "Meus Projetos",
    subtitle: "Aqui estão alguns dos meus projetos!",
    searchLabel: "Pesquisar projeto",
    searchPlaceholder: "Pesquisar Projeto...",
    empty: "Nenhum projeto encontrado para essa busca.",
  },
  contact: {
    whereToFind: "ONDE VOCÊ PODE ME\nENCONTRAR?",
    feelFree:
      "Sinta-se à vontade para se **conectar**\ne **conversar** comigo",
    downloadCv: "Baixar Currículo",
    letsTalk: "Vamos Conversar",
    sendMeA: "ME MANDE UMA\nMENSAGEM",
    cardTitle: "Me mande uma\nmensagem",
    emailLabel: "Email",
    emailPlaceholder: "Digite Seu Email...",
    messageLabel: "Mensagem",
    messagePlaceholder: "Digite sua mensagem...",
    send: "Enviar mensagem",
    codePassion: "Criar soluções",
    codeAlways: "Sempre aprendendo!",
  },
   sidebar: {
    nav: {
      home: "Home",
      about: "Sobre Mim",
      projects: "Projetos",
      contact: "Contato",
    },
    goHome: "Ir para a página inicial",
    mainNav: "Navegação principal",
    mobileNav: "Navegação mobile",
    codeOnGithub: "Código no GitHub",
    code: "Código",
    switchLanguage: "Trocar idioma",
    language: "Idioma",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
  },
  footer: {
    builtBy: "Desenvolvido por Rafael Oliveira © 2026",
    goHome: "Voltar para a página inicial",
    social: "Redes sociais",
  },
   modal: {
    close: "Fechar modal",
    eyebrow: "Documentos",
    title: "Baixar currículo",
    subtitle: "Escolha o idioma do currículo que deseja baixar.",
    ptName: "Português",
    ptDesc: "Currículo em português",
    enName: "Inglês",
    enDesc: "Currículo em inglês",
  },
  assistant: {
    askAboutMe: "Pergunte sobre mim",
    askAI: "Pergunte a IA",
    title: "Assistente do Rafael",
    guide: "Seu guia pelo portfólio",
    closeAssistant: "Fechar assistente",
    interactive: "Portfólio interativo",
    aiBadge: "IA",
    placeholderProject: "Faça uma pergunta...",
    placeholderGeneral: "Pergunte sobre o Rafael...",
    send: "Enviar pergunta",
    footerNote: "Assistente visual · A IA será conectada em breve.",
    actions: [
      {
        title: "Explore os projetos",
        subtitle: "Java, Full Stack e mais",
        prompt: "Quais projetos o Rafael desenvolveu?",
      },
      {
        title: "Conheça a trajetória",
        subtitle: "Formação, experiências e conquistas",
        prompt: "Qual é a trajetória do Rafael?",
      },
      {
        title: "O Rafael em 30 segundos",
        subtitle: "Um resumo para começar",
        prompt: "Faça um resumo do Rafael em 30 segundos.",
      },
    ],
    meet: "Conheça o Rafael.",
    tagline: "Da primeira ideia ao código.",
    intro:
      "Posso te contar sobre a trajetória, os projetos e as tecnologias do Rafael.",
    assistantLabel: "Assistente:",
    generalReply:
      "posso detalhar isso quando a IA do portfólio estiver conectada. Por enquanto, explore as páginas para conhecer o Rafael.",
    projectContext: "Contexto do projeto",
    today: "Hoje",
    defaultQuestion: "O que o Rafael desenvolveu nesse projeto?",
    suggestedQuestion: "O que o Rafael desenvolveu no projeto {title}?",
    projectReply:
      "Posso explicar a arquitetura e as decisões desse projeto quando a IA estiver conectada.",
    exploreCode: "Explore o código e os detalhes:",
    viewRepo: "Ver repositório",
    viewProject: "Ver projeto",
    whatExplore: "O que você quer explorar agora?",
    howWorks: "Como funciona esse projeto?",
  },
    card: {
    repo: "Repositório",
    view: "Visualizar",
    projectImageAlt: "Imagem do projeto {title}",
  },
  certificate: {
    viewAria: "Ver certificado: {name}",
    open: "Abrir",
    download: "Baixar",
    close: "Fechar certificado",
    previewTitle: "Visualização do certificado {name}",
    missingTitle: "Certificado disponível em breve",
    missingText: "Este certificado será anexado assim que estiver disponível.",
  },
};

type Dictionary = typeof pt;

// Tipado como Dictionary: se esquecer uma chave, o TypeScript reclama
const en: Dictionary = {
  home: {
    hello: "Hi, my name is",
    typed: [
      "IT Technician",
      "Computer Science",
      "Full-Stack Developer",
      "CyberSecurity",
      "Cloud Computing",
      "Always focused!",
    ],
    viewProjects: "View Projects",
    talkToMe: "Talk to Me",
    avatarAlt: "Rafael's profile picture",
    codingAlt: "Person programming on a computer",
    aboutTitle: "A Little More About Me",
    about1:
      "I **fell in love** with technology as a kid, and I'm always looking to learn **new technologies** and different things.",
    about2:
      "**Right now my focus is** going deeper into **Cloud Computing** and **Cybersecurity** to eventually become a **Cloud Engineer** or a **Cybersecurity** specialist. 💻",
    about3:
      "**Outside of code**, music and video games are **my moments** to recharge, and they end up being a great source of inspiration to **keep my creativity** and focus on the projects I build. 🤘🏽",
  },
  about: {
    whoAmI: "Who am I?",
    headline:
      "IT Technician, **Computer Science student** and **Passionate about Technology**",
    bio1: "I'm 18, a Computer Science student **(3/8)** and an IT graduate from **UNASP**. I'm specializing in Java, Spring Boot, Next.js, TypeScript and SQL, aiming to work as a **Full-Stack** developer with a growing interest in Cloud Computing.",
    bio2: "I'm **passionate** about technology, anime and games, and I'm always looking to broaden my horizons: I study **English and Spanish** to prepare for **global** opportunities, and I'm open to **international** opportunities.",
    bio3: "I also volunteer in the **media** team at my church, where I develop proactivity, teamwork and **responsibility** day to day.",
    skills: "Skills",
    others: "Others",
    certificates: "Certificates",
    career: "Career",
    contributions: "My **Contributions**",
  },
  projects: {
    title: "My Projects",
    subtitle: "Here are some of my projects!",
    searchLabel: "Search project",
    searchPlaceholder: "Search Project...",
    empty: "No projects found for this search.",
  },
  contact: {
    whereToFind: "WHERE CAN YOU\nFIND ME?",
    feelFree: "Feel free to **connect**\nand **chat** with me",
    downloadCv: "Download Résumé",
    letsTalk: "Let's Talk",
    sendMeA: "SEND ME A\nMESSAGE",
    cardTitle: "Send me a\nmessage",
    emailLabel: "Email",
    emailPlaceholder: "Enter your email...",
    messageLabel: "Message",
    messagePlaceholder: "Enter your message...",
    send: "Send message",
    codePassion: "Building solutions",
    codeAlways: "Always learning!",
  },
  sidebar: {
    nav: {
      home: "Home",
      about: "About Me",
      projects: "Projects",
      contact: "Contact",
    },
    goHome: "Go to the home page",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    codeOnGithub: "Code on GitHub",
    code: "Code",
    switchLanguage: "Switch language",
    language: "Language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  footer: {
    builtBy: "Built by Rafael Oliveira © 2026",
    goHome: "Back to the home page",
    social: "Social media",
  },
    modal: {
    close: "Close modal",
    eyebrow: "Documents",
    title: "Download résumé",
    subtitle: "Choose the language of the résumé you want to download.",
    ptName: "Portuguese",
    ptDesc: "Résumé in Portuguese",
    enName: "English",
    enDesc: "Résumé in English",
  },
  assistant: {
    askAboutMe: "Ask about me",
    askAI: "Ask the AI",
    title: "Rafael's Assistant",
    guide: "Your guide to the portfolio",
    closeAssistant: "Close assistant",
    interactive: "Interactive portfolio",
    aiBadge: "AI",
    placeholderProject: "Ask a question...",
    placeholderGeneral: "Ask about Rafael...",
    send: "Send question",
    footerNote: "Visual assistant · The AI will be connected soon.",
    actions: [
      {
        title: "Explore the projects",
        subtitle: "Java, Full Stack and more",
        prompt: "What projects has Rafael built?",
      },
      {
        title: "Discover his journey",
        subtitle: "Education, experience and achievements",
        prompt: "What is Rafael's background?",
      },
      {
        title: "Rafael in 30 seconds",
        subtitle: "A quick summary to start",
        prompt: "Give me a 30-second summary of Rafael.",
      },
    ],
    meet: "Meet Rafael.",
    tagline: "From the first idea to code.",
    intro:
      "I can tell you about Rafael's background, projects and technologies.",
    assistantLabel: "Assistant:",
    generalReply:
      "I can go into more detail once the portfolio's AI is connected. For now, explore the pages to get to know Rafael.",
    projectContext: "Project context",
    today: "Today",
    defaultQuestion: "What did Rafael build in this project?",
    suggestedQuestion: "What did Rafael build in the {title} project?",
    projectReply:
      "I can explain this project's architecture and decisions once the AI is connected.",
    exploreCode: "Explore the code and details:",
    viewRepo: "View repository",
    viewProject: "View project",
    whatExplore: "What do you want to explore next?",
    howWorks: "How does this project work?",
  },
    card: {
    repo: "Repository",
    view: "Live demo",
    projectImageAlt: "Image of the {title} project",
  },
  certificate: {
    viewAria: "View certificate: {name}",
    open: "Open",
    download: "Download",
    close: "Close certificate",
    previewTitle: "Preview of the {name} certificate",
    missingTitle: "Certificate coming soon",
    missingText: "This certificate will be attached as soon as it's available.",
  },
};

const translations: Record<Lang, Dictionary> = { pt, en };

/* ------------------------------------------------------------------ */
/* CONTEXT + PROVIDER + HOOK                                           */
/* ------------------------------------------------------------------ */

// Mini "store" do idioma: guarda no localStorage e avisa quem estiver ouvindo
const listeners = new Set<() => void>();
let idiomaEmMemoria: Lang = "pt"; // fallback se o localStorage estiver bloqueado

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback); // sincroniza entre abas
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): Lang {
  try {
    const salvo = localStorage.getItem("lang");
    if (salvo === "pt" || salvo === "en") return salvo;
  } catch {}
  return idiomaEmMemoria;
}

// No servidor (e na hidratação) sempre começa em português
function getServerSnapshot(): Lang {
  return "pt";
}

function salvarIdioma(novo: Lang) {
  idiomaEmMemoria = novo;
  try {
    localStorage.setItem("lang", novo);
  } catch {}
  listeners.forEach((callback) => callback());
}

type LanguageContextType = {
  lang: Lang;
  t: Dictionary;
  toggleLang: () => void;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Só mexe no DOM, sem setState, então o lint não reclama
  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const toggleLang = () => salvarIdioma(lang === "pt" ? "en" : "pt");

  return (
    <LanguageContext.Provider
      value={{ lang, t: translations[lang], toggleLang }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage precisa estar dentro de <LanguageProvider>");
  }
  return ctx;
}