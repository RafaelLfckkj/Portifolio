"use client";

import {
  faHtml5,
  faCss3,
  faReact,
  faNodeJs,
  faGitAlt,
  faJs,
  faTailwindCss,
  faAngular,
  faTypescript,
  faPython,
  faJava,
  faGithub,
  faWindows,
  faTrello,
  faFigma,
  faGoogleDrive,
  faOpera,
  faPostgresql,
  faDocker,
  faOpenai,
  faClaude,
  faAws,
  faNotion,
} from "@fortawesome/free-brands-svg-icons";

import { SiGithubcopilot, SiNextdotjs } from "react-icons/si";
import dynamic from "next/dynamic";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((module) => module.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div className="h-24 w-80 animate-pulse rounded-xl bg-[#061825]" />
    ),
  },
);

import CardSkill from "../components/cardSkill";
import CardSkillEx from "../components/cardSkillEx";
import { faDatabase, faTerminal } from "@fortawesome/free-solid-svg-icons";

import CardCertificados from "../components/cardCertificados";
import CardCarreira from "../components/cardCarreira";
import {
  Bilingual,
  rich,
  same,
  useLanguage,
} from "../components/LanguageContext";

// Dados de lista com texto nos dois idiomas
const certificados: {
  plataforma: string;
  nome: Bilingual;
  url?: string;
}[] = [
  {
    plataforma: "Udemy",
    nome: {
      pt: "Java POO COMPLETO do zero",
      en: "Complete Java OOP from scratch",
    },
    url: "/Certificados/CursoJava.pdf",
  },
  {
    plataforma: "Udemy",
    nome: { pt: "Banco de Dados SQL", en: "SQL Databases" },
    url: "/Certificados/CursoDeSQLUdemy.pdf",
  },
  {
    plataforma: "Udemy",
    nome: {
      pt: "Next.js COMPLETO do zero",
      en: "Complete Next.js from scratch",
    },
    url: "/Certificados/CursoDeNextJS.pdf",
  },
  {
    plataforma: "Rocketseat",
    nome: { pt: "MiniCurso de Java", en: "Java Mini Course" },
    url: "/Certificados/Certificado_MinicursoDeJava.pdf",
  },
  {
    plataforma: "Rocketseat",
    nome: {
      pt: "Next.js App Router e Testes",
      en: "Next.js App Router and Testing",
    },
    url: "/Certificados/Certificado_Next.jsAppRouterETestes.pdf",
  },
  {
    plataforma: "Rocketseat",
    nome: {
      pt: "Angular Curso Introdutorio",
      en: "Angular Introductory Course",
    },
    url: "/Certificados/Certificado_AngularCursoIntrodutorio.pdf",
  },
  {
    plataforma: "DIO",
    nome: {
      pt: "Introdução Engenharia de Prompts",
      en: "Introduction to Prompt Engineering",
    },
    url: "/Certificados/IntroducaoPrompt.pdf",
  },
  {
    plataforma: "DIO",
    nome: { pt: "Fundamentos de IA Moderna", en: "Modern AI Fundamentals" },
    url: "/Certificados/FundamentoIAModerna.pdf",
  },
  {
    plataforma: "DIO - Itaú",
    nome: {
      pt: "Bootcamp Java - em andamento",
      en: "Java Bootcamp - in progress",
    },
  },
  {
    plataforma: "Udemy",
    nome: {
      pt: "Java na prática no IntelliJ IDEA",
      en: "Hands-on Java with IntelliJ IDEA",
    },
    url: "/Certificados/JavaIntelliJ.pdf",
  },
  {
    plataforma: "DIO",
    nome: {
      pt: "Collections e outras classes úteis do Java",
      en: "Collections and other useful Java classes",
    },
    url: "/Certificados/CertificadoCollectionJava.pdf",
  },
  {
    plataforma: "Google Cloud - Participação no   Evento",
    nome: {
      pt: "Capacita+: Construa com o Gemini",
      en: "Capacita+: Build with Gemini",
    },
    url: "/Certificados/Certificado_CapacitaConstruaComOGemini.pdf",
  },
];

const carreira: {
  categoria: Bilingual;
  titulo: Bilingual;
  instituicao: Bilingual;
  periodo?: string;
  status: Bilingual;
  concluido?: boolean;
}[] = [
  {
    categoria: { pt: "Acadêmica", en: "Academic" },
    titulo: {
      pt: "Ensino Médio + Técnico em Informática",
      en: "High School + IT Technician Diploma",
    },
    instituicao: same("UNASP — São Paulo"),
    periodo: "01/2023 – 12/2025",
    status: {
      pt: "Concluído · TCC premiado",
      en: "Completed · Award-winning capstone project",
    },
    concluido: true,
  },
  {
    categoria: { pt: "Acadêmica", en: "Academic" },
    titulo: {
      pt: "Bacharelado em Ciência da Computação",
      en: "Bachelor's in Computer Science",
    },
    instituicao: same("UNASP — São Paulo"),
    periodo: "01/2026 – 12/2029",
    status: {
      pt: "Cursando · 3º Semestre",
      en: "In progress · 3rd Semester",
    },
    concluido: true,
  },
  {
    categoria: { pt: "Experiência", en: "Experience" },
    titulo: { pt: "Experiência profissional", en: "Professional experience" },
    instituicao: {
      pt: "Em busca da primeira oportunidade",
      en: "Looking for my first opportunity",
    },
    status: same(""),
  },
];

export default function Sobre() {
  const { t, lang } = useLanguage();

  return (
    <div className="flex flex-col justify-center items-center gap-10 mt-20 mb-20 w-full">
      {/* ------------------ */}

      {/* textos sobre mim */}
      <div className="sm:flex justify-center sm:items-center xl:w-240 xl:gap-32 lg:w-230 grid text-center sm:text-left">
        {/* titulos */}
        <div className="w-full sm:w-100 xl:m-0 lg:ml-22">
          <h1 className="text-5xl mb-6 text-principal font-bold sm:w-150">
            {t.about.whoAmI}
          </h1>

          <h2 className="text-2xl leading-tight sm:mb-0 mb-5 sm:mx-0 mx-5 font-semibold">
            {rich(t.about.headline)}
          </h2>
        </div>

        {/* textos */}
        <div>
          <p className="xl:w-125 sm:text-sm text-[10px] text-center leading-relaxed sm:text-justify lg:w-90 md:w-80 mx-5 sm:mx-0">
            {rich(t.about.bio1)}
            <br />
            <br />
            {rich(t.about.bio2)}
            <br />
            <br />
            {rich(t.about.bio3)}
          </p>
        </div>
      </div>

      {/* ------------------ */}

      <div className="mt-10 w-full flex flex-col items-center ">
        <h1 className="text-center text-3xl font-bold">{t.about.skills}</h1>

        <div className="mx-auto mt-10 grid w-fit max-w-full grid-cols-1 justify-items-center gap-5 px-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <CardSkillEx
            titulo="Front-End"
            habilidades={[
              { icone: faHtml5, nome: "HTML5" },
              { icone: faCss3, nome: "CSS3" },
              { icone: faJs, nome: "JavaScript" },
              { icone: faReact, nome: "React" },
              { icone: faTailwindCss, nome: "Tailwind CSS" },
              { icone: faAngular, nome: "Angular" },
              { icone: faTypescript, nome: "TypeScript" },
              { icone: SiNextdotjs, nome: "Next.js", tipo: "ri" },
            ]}
          />
          <CardSkill
            titulo="Back-End"
            habilidades={[
              { icone: faJava, nome: "Java" },
              { icone: faPython, nome: "Python" },
              { icone: faNodeJs, nome: "Node.js" },
              { icone: faDatabase, nome: "SQL, MySql" },
              { icone: faPostgresql, nome: "Postgresql" },
              { icone: faDocker, nome: "Docker" },
              { icone: faAws, nome: "AWS" },
            ]}
          />
          <CardSkill
            titulo={t.about.others}
            habilidades={[
              { icone: faGitAlt, nome: "Git" },
              { icone: faGithub, nome: "GitHub" },
              { icone: faWindows, nome: "Windows " },
              { icone: faTrello, nome: "Trello" },
              { icone: faFigma, nome: "Figma" },
              { icone: faGoogleDrive, nome: "Google Drive" },
              { icone: faTerminal, nome: "Terminal" },
              { icone: faOpera, nome: "Opera" },
              { icone: faOpenai, nome: "ChatGPT, Codex" },
              { icone: faClaude, nome: "Claude" },
              { icone: SiGithubcopilot, nome: "Copilot", tipo: "ri" },
              { icone: faNotion, nome: "Notion" },
            ]}
          />
        </div>

        <div className="mt-10 bg-[#061825] rounded-2xl w-[90%] sm:w-fit mx-auto p-6 lg:p-10 md:p-4 justify-center items-center flex flex-col border ">
          <h1 className="text-center text-3xl font-bold text-white mb-5">
            {t.about.certificates}
          </h1>

          <div className="grid sm:grid-cols-3 justify-center items-center lg:gap-4 xl:gap-4 md:gap-2 gap-2 justify-items-center">
            {certificados.map((c) => (
              <CardCertificados
                key={c.nome.pt}
                titulo={c.plataforma}
                habilidades={c.nome[lang]}
                certificadoUrl={c.url}
              />
            ))}
          </div>
        </div>

        <section className="mt-20 w-[90%] max-w-5xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-white sm:text-4xl">
            {t.about.career}
          </h2>

          <div className="relative ml-5 space-y-4 border-l border-[#356273] pl-7 sm:ml-8 sm:pl-7">
            {carreira.map((c) => (
              <CardCarreira
                key={c.titulo.pt}
                categoria={c.categoria[lang]}
                titulo={c.titulo[lang]}
                instituicao={c.instituicao[lang]}
                periodo={c.periodo}
                status={c.status[lang]}
                concluido={c.concluido}
              />
            ))}
          </div>
        </section>

        <div className="mt-25 w-full">
          <h1 className="text-center font-extrabold text-4xl sm:text-5xl lg:text-4xl px-4">
            {rich(t.about.contributions)}
          </h1>
        </div>
        <div className="scale-35 w-fit sm:scale-80 lg:scale-90 xl:scale-100">
          <GitHubCalendar
            username="rafaellfckkj"
            colorScheme="light"
            className="mt-10 mb-25 ml-10 "
          />
        </div>
      </div>
    </div>
  );
}
