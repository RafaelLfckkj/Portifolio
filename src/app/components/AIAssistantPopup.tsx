"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faArrowUp,
  faWandMagicSparkles,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

export interface AssistantProject {
  titulo: string;
  texto: string;
  habilidades: string[];
  repositorio: string;
  visualizar?: string;
}

interface AIAssistantPopupProps {
  project?: AssistantProject;
  variant?: "floating" | "card";
}

const generalActions = [
  { title: "Explore os projetos", subtitle: "Java, Full Stack e mais", prompt: "Quais projetos o Rafael desenvolveu?" },
  { title: "Conheça a trajetória", subtitle: "Formação, experiências e conquistas", prompt: "Qual é a trajetória do Rafael?" },
  { title: "O Rafael em 30 segundos", subtitle: "Um resumo para começar", prompt: "Faça um resumo do Rafael em 30 segundos." },
];

export default function AIAssistantPopup({
  project,
  variant = "floating",
}: AIAssistantPopupProps) {
  const [aberto, setAberto] = useState(false);
  const [pergunta, setPergunta] = useState("");
  const [respostaVisivel, setRespostaVisivel] = useState(false);

  useEffect(() => {
    if (!aberto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAberto(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [aberto]);

  const enviarPergunta = (texto = pergunta) => {
    if (!texto.trim()) return;
    setPergunta(texto);
    setRespostaVisivel(true);
  };

  const fechar = () => {
    setAberto(false);
    setRespostaVisivel(false);
  };

  return (
    <>
      {variant === "floating" ? (
        <button
          type="button"
          aria-label="Pergunte sobre mim"
          onClick={() => setAberto(true)}
          className="group fixed bottom-5 right-5 z-40 flex h-12 w-12 cursor-pointer items-center overflow-hidden rounded-full border border-[#1d3b48] bg-[#061825]/95 text-[#7ed8bf] shadow-lg shadow-black/25 backdrop-blur transition-all duration-300 hover:w-56 hover:border-[#7ed8bf] sm:bottom-7 sm:right-7"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center text-lg">
            <FontAwesomeIcon icon={faWandMagicSparkles} />
          </span>
          <span className="whitespace-nowrap pr-5 text-sm font-semibold text-slate-200 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            Pergunte sobre mim
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setAberto(true)}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[#356273] bg-[#102d3a] px-3 text-xs font-semibold text-slate-200 transition-colors hover:border-[#7ed8bf] hover:text-[#7ed8bf]"
        >
          Pergunte a IA
                  <FontAwesomeIcon icon={faWandMagicSparkles} />
        </button>
      )}

      {aberto && typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[150] flex items-center justify-center bg-[#02090d]/75 p-4 backdrop-blur-sm assistant-backdrop"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) fechar();
            }}
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="assistant-title"
              className="flex h-[min(680px,calc(100vh-2rem))] w-full max-w-[430px] flex-col overflow-hidden rounded-3xl border border-[#1d4b56] bg-[#081f2a] shadow-2xl shadow-black/40 assistant-modal"
            >
            <header className="flex items-center justify-between border-b border-[#1d3b48] px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#123b45] text-[#7ed8bf]">
                  <FontAwesomeIcon icon={faWandMagicSparkles} />
                </span>
                <div>
                  <h2 id="assistant-title" className="text-sm font-bold text-slate-100">
                    Assistente do Rafael
                  </h2>
                  <p className="mt-0.5 text-[10px] text-[#a8bcc3]">
                    <span className="mr-1 text-[#7ed8bf]">●</span> Seu guia pelo portfólio
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={fechar}
                aria-label="Fechar assistente"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-[#102f3b] text-slate-300 transition-colors hover:bg-[#1d4a4c] hover:text-[#7ed8bf]"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-5">
              <div className="mb-5 flex items-center justify-between text-[9px] uppercase tracking-wider text-[#78909a]">
                <span>Portfólio interativo</span>
                <span className="rounded-md bg-[#123b45] px-2 py-1 text-[#7ed8bf]">IA</span>
              </div>

              {project ? (
                <ProjectConversation
                  project={project}
                  pergunta={pergunta}
                  respostaVisivel={respostaVisivel}
                  onSuggestedQuestion={() => enviarPergunta(`O que o Rafael desenvolveu no projeto ${project.titulo}?`)}
                />
              ) : (
                <GeneralConversation
                  pergunta={pergunta}
                  respostaVisivel={respostaVisivel}
                  onAction={(prompt) => enviarPergunta(prompt)}
                />
              )}
            </div>

            <footer className="border-t border-[#1d3b48] p-4">
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  enviarPergunta();
                }}
                className="flex items-center gap-2 rounded-xl border border-[#1d3b48] bg-[#06151d] p-1.5"
              >
                <input
                  value={pergunta}
                  onChange={(event) => setPergunta(event.target.value)}
                  placeholder={project ? "Faça uma pergunta..." : "Pergunte sobre o Rafael..."}
                  className="min-w-0 flex-1 bg-transparent px-2 text-xs text-white outline-none placeholder:text-[#78909a]"
                />
                <button
                  type="submit"
                  aria-label="Enviar pergunta"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#7ed8bf] text-[#06221f] transition-transform hover:-translate-y-0.5"
                >
                  <FontAwesomeIcon icon={faArrowUp} />
                </button>
              </form>
              <p className="mt-2 px-1 text-[9px] text-[#78909a]">
                Assistente visual · A IA será conectada em breve.
              </p>
            </footer>
            </section>
          </div>,
          document.body,
        )}
    </>
  );
}

function GeneralConversation({
  pergunta,
  respostaVisivel,
  onAction,
}: {
  pergunta: string;
  respostaVisivel: boolean;
  onAction: (prompt: string) => void;
}) {
  return (
    <div className="assistant-content-enter">
      <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#123b45] text-sm font-bold text-[#7ed8bf]">
        &lt;R/&gt;
      </span>
      <h3 className="text-2xl font-bold text-slate-100">Conheça o Rafael.</h3>
      <p className="mt-1 text-xs text-[#a8bcc3]">Da primeira ideia ao código.</p>
      <p className="mt-5 text-sm leading-relaxed text-slate-200">
        Posso te contar sobre a trajetória, os projetos e as tecnologias do Rafael.
      </p>

      <div className="mt-5 grid gap-2">
        {generalActions.map((action) => (
          <button
            key={action.title}
            type="button"
            onClick={() => onAction(action.prompt)}
            className="group flex cursor-pointer items-center justify-between rounded-xl border border-[#28505b] bg-[#102f3b] px-3 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7ed8bf] hover:bg-[#123b45]"
          >
            <span>
              <span className="block text-xs font-semibold text-slate-100">{action.title}</span>
              <span className="mt-1 block text-[10px] text-[#a8bcc3]">{action.subtitle}</span>
            </span>
            <FontAwesomeIcon icon={faArrowRight} className="text-[#7ed8bf] transition-transform group-hover:translate-x-1" />
          </button>
        ))}
      </div>

      {respostaVisivel && pergunta && (
        <div className="mt-4 rounded-xl border border-[#1d4b56] bg-[#123b36] p-3 text-xs text-slate-100 assistant-content-enter">
          <span className="text-[#7ed8bf]">Assistente:</span> posso detalhar isso quando a IA do portfólio estiver conectada. Por enquanto, explore as páginas para conhecer o Rafael.
        </div>
      )}
    </div>
  );
}

function ProjectConversation({
  project,
  pergunta,
  respostaVisivel,
  onSuggestedQuestion,
}: {
  project: AssistantProject;
  pergunta: string;
  respostaVisivel: boolean;
  onSuggestedQuestion: () => void;
}) {
  return (
    <div className="assistant-content-enter">
      <div className="rounded-xl border border-[#28505b] bg-[#102f3b] p-3">
        <p className="text-[9px] font-semibold uppercase tracking-wider text-[#7ed8bf]">Contexto do projeto</p>
        <h3 className="mt-1 text-base font-bold text-slate-100">{project.titulo}</h3>
        <p className="mt-1 text-[10px] text-[#a8bcc3]">{project.habilidades.join(" · ")}</p>
      </div>

      <p className="mt-5 text-[9px] uppercase tracking-wider text-[#78909a]">Hoje</p>
      <div className="ml-auto mt-2 max-w-[85%] rounded-xl bg-[#154f47] px-3 py-3 text-xs text-slate-100">
        {pergunta || `O que o Rafael desenvolveu nesse projeto?`}
      </div>

      <div className="mt-5 flex items-center gap-2 text-[9px] font-semibold uppercase text-[#7ed8bf]">
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#1d4a4c]">+</span>
        Assistente do Rafael
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-200">
        {respostaVisivel ? "Posso explicar a arquitetura e as decisões desse projeto quando a IA estiver conectada." : project.texto}
      </p>

      <p className="mt-4 text-xs text-[#a8bcc3]">Explore o código e os detalhes:</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <Link href={project.repositorio} target="_blank" rel="noreferrer" className="rounded-lg border border-[#28505b] bg-[#102f3b] px-3 py-2 text-[10px] font-semibold text-slate-100 hover:border-[#7ed8bf]">
          Ver repositório <FontAwesomeIcon icon={faArrowRight} className="ml-2 text-[#7ed8bf]" />
        </Link>
        {project.visualizar && (
          <Link href={project.visualizar} target="_blank" rel="noreferrer" className="rounded-lg border border-[#28505b] bg-[#102f3b] px-3 py-2 text-[10px] font-semibold text-slate-100 hover:border-[#7ed8bf]">
            Ver projeto
          </Link>
        )}
      </div>

      <p className="mt-5 text-[10px] text-[#78909a]">O que você quer explorar agora?</p>
      <button type="button" onClick={onSuggestedQuestion} className="mt-2 flex w-full cursor-pointer items-center justify-between rounded-lg border border-[#28505b] px-3 py-2 text-left text-[10px] text-slate-200 hover:border-[#7ed8bf]">
        Como funciona esse projeto?
        <FontAwesomeIcon icon={faArrowRight} className="text-[#7ed8bf]" />
      </button>
    </div>
  );
}
