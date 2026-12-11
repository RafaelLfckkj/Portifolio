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
  }
);

import CardSkill from "../components/cardSkill";
import CardSkillEx from "../components/cardSkillEx";
import { faDatabase, faTerminal } from "@fortawesome/free-solid-svg-icons";

import CardCertificados from "../components/cardCertificados";
import CardCarreira from "../components/cardCarreira";

export default function Sobre() {
  return (
    <div className="flex flex-col justify-center items-center gap-10 mt-20 mb-20 w-full">
      {/* ------------------ */}

      {/* textos sobre mim */}
      <div className="sm:flex justify-center sm:items-center xl:w-240 xl:gap-32 lg:w-230 grid text-center sm:text-left">
        {/* titulos */}
        <div className="w-full sm:w-100 xl:m-0 lg:ml-22">
          <h1 className="text-5xl mb-6 text-principal font-bold sm:w-150">
            Quem sou eu?
          </h1>

          <h2 className="text-2xl leading-tight sm:mb-0 mb-5 sm:mx-0 mx-5 font-semibold">
            Técnico em T.I
            <span className="text-principal"> Graduando</span> em Ciencia da
            Computação e{" "}
            <span className="text-principal"> Apaixonado por Tecnologia</span>
          </h2>
        </div>

        {/* textos */}
        <div>
          <p className="xl:w-125 sm:text-sm text-[10px] text-center leading-relaxed sm:text-justify lg:w-90 md:w-80 mx-5 sm:mx-0">
            Tenho 18 anos, sou estudante de Ciência da Computação{" "}
            <span className="text-principal">(3/8)</span> e formado em TI pelo{" "}
            <span className="text-principal">UNASP</span>. Estou me
            especializando em Java, Spring Boot, Next.js, TypeScript e SQL, com o objetivo de
            atuar como desenvolvedor {" "}
              <span className="text-principal">Full-Stack </span>
              com interesse crescente em Cloud Computing.
            <br />
            <br />
            <span className="text-principal">Sou apaixonado</span> por
            tecnologia, animes e jogos, e estou sempre buscando expandir meus
            horizontes estudo{" "}
            <span className="text-principal">inglês e espanhol</span> para me
            preparar para oportunidades{" "}
            <span className="text-principal">globais</span>, e estou aberto a
            oportunidades
            <span className="text-principal"> internacionais.</span> <br />{" "}
            <br />
            Também atuo como <span className="text-principal">
              voluntário
            </span>{" "}
            na área de <span className="text-principal">mídia</span> da minha
            igreja, onde desenvolvo proatividade, trabalho em equipe e{" "}
            <span className="text-principal">responsabilidade</span> no dia a
            dia.
          </p>
        </div>
      </div>

      {/* ------------------ */}

      <div className="mt-10 w-full flex flex-col items-center ">
        <h1 className="text-center text-3xl font-bold">Habilidades</h1>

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
              {icone: faDocker, nome: "Docker"},
              {icone: faAws, nome: "AWS"},
            ]}
          />
          <CardSkill
            titulo="Outros"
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
            Certificados
          </h1>

          <div className="grid sm:grid-cols-3 justify-center items-center lg:gap-4 xl:gap-4 md:gap-2 gap-2 justify-items-center">
            <CardCertificados
              titulo="Udemy"
              habilidades="Java POO COMPLETO do zero"
              certificadoUrl="/Certificados/CursoJava.pdf"
            />
            <CardCertificados 
              titulo="Udemy" 
              habilidades="Banco de Dados SQL" 
              certificadoUrl="/Certificados/CursoDeSQLUdemy.pdf"
            />
            <CardCertificados
              titulo="Udemy"
              habilidades="Next.js COMPLETO do zero"
              certificadoUrl="/Certificados/CursoDeNextJS.pdf"
            />
            <CardCertificados
              titulo="Udemey"
              habilidades="Angular 19 COMPLETO"
            />
            <CardCertificados
              titulo="Rocketseat"
              habilidades="MiniCurso de Java"
              certificadoUrl="/Certificados/Certificado_MinicursoDeJava.pdf"
            />
            <CardCertificados
              titulo="Rocketseat"
              habilidades="Next.js App Router e Testes"
              certificadoUrl="/Certificados/Certificado_Next.jsAppRouterETestes.pdf"
            />
            <CardCertificados
              titulo="Rocketseat"
              habilidades="Angular Curso Introdutorio"
              certificadoUrl="/Certificados/Certificado_AngularCursoIntrodutorio.pdf"
            />
            <CardCertificados
              titulo="DIO"
              habilidades="Introdução Engenharia de Prompts"
              certificadoUrl="/Certificados/IntroducaoPrompt.pdf"
            />
            <CardCertificados
              titulo="DIO"
              habilidades="Fundamentos de IA Moderna"
              certificadoUrl="/Certificados/FundamentoIAModerna.pdf"
            />
            <CardCertificados
              titulo="DIO - Itaú"
              habilidades="Bootcamp Java - em andamento"
            />
            <CardCertificados
              titulo="Udemy"
              habilidades="Java na prática no IntelliJ IDEA"
              certificadoUrl="/Certificados/JavaIntelliJ.pdf"
            />
          </div>
        </div>

        <section className="mt-20 w-[90%] max-w-5xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-white sm:text-4xl">
            Carreira
          </h2>

          <div className="relative ml-5 space-y-4 border-l border-[#356273] pl-7 sm:ml-8 sm:pl-7" >
            <CardCarreira
              categoria="Acadêmica"
              titulo="Ensino Médio + Técnico em Informática"
              instituicao="UNASP — São Paulo"
              periodo="01/2023 – 12/2025"
              status="Concluído · TCC premiado"
              concluido
            />
            <CardCarreira
              categoria="Acadêmica"
              titulo="Bacharelado em Ciência da Computação"
              instituicao="UNASP — São Paulo"
              periodo="01/2026 – 12/2029"
              status="Cursando · 3º Semestre"
              concluido
            />
            <CardCarreira
              categoria="Experiência"
              titulo="Experiência profissional"
              instituicao="Em busca da primeira oportunidade"
              status=""
            />
          </div>
        </section>

        <div className="mt-25 w-full">
          <h1 className="text-center font-extrabold text-4xl sm:text-5xl lg:text-4xl px-4">
            Minhas
            <span className="text-principal"> Contribuições</span>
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
