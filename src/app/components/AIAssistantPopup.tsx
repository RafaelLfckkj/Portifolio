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
import { useLanguage } from "./LanguageContext";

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

export default function AIAssistantPopup({
  project,
  variant = "floating",
}: AIAssistantPopupProps) {
  const { t } = useLanguage();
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
          aria-label={t.assistant.askAboutMe}
          onClick={() => setAberto(true)}
          className="group fixed bottom-5 right-5 z-40 flex h-12 w-12 cursor-pointer items-center overflow-hidden rounded-full border border-[#1d3b48] bg-[#061825]/95 text-[#7ed8bf] shadow-lg shadow-black/25 backdrop-blur transition-all duration-300 hover:w-56 hover:border-[#7ed8bf] sm:bottom-7 sm:right-7"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center text-lg">
            <FontAwesomeIcon icon={faWandMagicSparkles} />
          </span>
          <span className="whitespace-nowrap pr-5 text-sm font-semibold text-slate-200 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            {t.assistant.askAboutMe}
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setAberto(true)}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[#356273] bg-[#102d3a] px-3 text-xs font-semibold text-slate-200 transition-colors hover:border-[#7ed8bf] hover:text-[#7ed8bf]"
        >
          {t.assistant.askAI}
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
                      {t.assistant.title}
                    </h2>
                    <p className="mt-0.5 text-[10px] text-[#a8bcc3]">
                      <span className="mr-1 text-[#7ed8bf]">●</span> {t.assistant.guide}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={fechar}
                  aria-label={t.assistant.closeAssistant}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-[#102f3b] text-slate-300 transition-colors hover:bg-[#1d4a4c] hover:text-[#7ed8bf]"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </header>

              <div className="flex-1 overflow-y-auto p-5">
                <div className="mb-5 flex items-center justify-between text-[9px] uppercase tracking-wider text-[#78909a]">
                  <span>{t.assistant.interactive}</span>
                  <span className="rounded-md bg-[#123b45] px-2 py-1 text-[#7ed8bf]">{t.assistant.aiBadge}</span>
                </div>

                {project ? (
                  <ProjectConversation
                    project={project}
                    pergunta={pergunta}
                    respostaVisivel={respostaVisivel}
                    onSuggestedQuestion={() =>
                      enviarPergunta(
                        t.assistant.suggestedQuestion.replace("{title}", project.titulo)
                      )
                    }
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
                    placeholder={project ? t.assistant.placeholderProject : t.assistant.placeholderGeneral}
                    className="min-w-0 flex-1 bg-transparent px-2 text-xs text-white outline-none placeholder:text-[#78909a]"
                  />
                  <button
                    type="submit"
                    aria-label={t.assistant.send}
                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#7ed8bf] text-[#06221f] transition-transform hover:-translate-y-0.5"
                  >
                    <FontAwesomeIcon icon={faArrowUp} />
                  </button>
                </form>
                <p className="mt-2 px-1 text-[9px] text-[#78909a]">
                  {t.assistant.footerNote}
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
  const { t } = useLanguage();

  return (
    <div className="assistant-content-enter">
      <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#123b45] text-sm font-bold text-[#7ed8bf]">
        &lt;R/&gt;
      </span>
      <h3 className="text-2xl font-bold text-slate-100">{t.assistant.meet}</h3>
      <p className="mt-1 text-xs text-[#a8bcc3]">{t.assistant.tagline}</p>
      <p className="mt-5 text-sm leading-relaxed text-slate-200">
        {t.assistant.intro}
      </p>

      <div className="mt-5 grid gap-2">
        {t.assistant.actions.map((action) => (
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
          <span className="text-[#7ed8bf]">{t.assistant.assistantLabel}</span> {t.assistant.generalReply}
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
  const { t } = useLanguage();

  return (
    <div className="assistant-content-enter">
      <div className="rounded-xl border border-[#28505b] bg-[#102f3b] p-3">
        <p className="text-[9px] font-semibold uppercase tracking-wider text-[#7ed8bf]">{t.assistant.projectContext}</p>
        <h3 className="mt-1 text-base font-bold text-slate-100">{project.titulo}</h3>
        <p className="mt-1 text-[10px] text-[#a8bcc3]">{project.habilidades.join(" · ")}</p>
      </div>

      <p className="mt-5 text-[9px] uppercase tracking-wider text-[#78909a]">{t.assistant.today}</p>
      <div className="ml-auto mt-2 max-w-[85%] rounded-xl bg-[#154f47] px-3 py-3 text-xs text-slate-100">
        {pergunta || t.assistant.defaultQuestion}
      </div>

      <div className="mt-5 flex items-center gap-2 text-[9px] font-semibold uppercase text-[#7ed8bf]">
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#1d4a4c]">+</span>
        {t.assistant.title}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-200">
        {respostaVisivel ? t.assistant.projectReply : project.texto}
      </p>

      <p className="mt-4 text-xs text-[#a8bcc3]">{t.assistant.exploreCode}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <Link href={project.repositorio} target="_blank" rel="noreferrer" className="rounded-lg border border-[#28505b] bg-[#102f3b] px-3 py-2 text-[10px] font-semibold text-slate-100 hover:border-[#7ed8bf]">
          {t.assistant.viewRepo} <FontAwesomeIcon icon={faArrowRight} className="ml-2 text-[#7ed8bf]" />
        </Link>
        {project.visualizar && (
          <Link href={project.visualizar} target="_blank" rel="noreferrer" className="rounded-lg border border-[#28505b] bg-[#102f3b] px-3 py-2 text-[10px] font-semibold text-slate-100 hover:border-[#7ed8bf]">
            {t.assistant.viewProject}
          </Link>
        )}
      </div>

      <p className="mt-5 text-[10px] text-[#78909a]">{t.assistant.whatExplore}</p>
      <button type="button" onClick={onSuggestedQuestion} className="mt-2 flex w-full cursor-pointer items-center justify-between rounded-lg border border-[#28505b] px-3 py-2 text-left text-[10px] text-slate-200 hover:border-[#7ed8bf]">
        {t.assistant.howWorks}
        <FontAwesomeIcon icon={faArrowRight} className="text-[#7ed8bf]" />
      </button>
    </div>
  );
}