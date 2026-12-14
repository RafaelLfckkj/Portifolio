"use client";

import { useEffect, useId, useRef, useState } from "react";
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
  const { t, lang } = useLanguage();
  const titleId = useId();

  const [aberto, setAberto] = useState(false);
  const [pergunta, setPergunta] = useState("");
  const [ultimaPergunta, setUltimaPergunta] = useState("");
  const [resposta, setResposta] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const requestRef = useRef<AbortController | null>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const textos =
    lang === "en"
      ? {
          loading: "Preparing a response…",
          error: "The assistant is unavailable. Please try again shortly.",
          limit: "Usage limit reached. Please wait and try again.",
          shorter: "Please write a shorter question.",
          preparing: "The assistant is still being prepared.",
          privacy:
            "Messages are sent to Google. Do not share sensitive data. AI can make mistakes.",
          you: "You",
        }
      : {
          loading: "Preparando uma resposta…",
          error: "O assistente está indisponível. Tente novamente em instantes.",
          limit: "Limite de uso atingido. Aguarde um pouco e tente novamente.",
          shorter: "Escreva uma pergunta mais curta.",
          preparing: "O assistente ainda está em preparação.",
          privacy:
            "Mensagens enviadas ao Google. Não envie dados sensíveis. A IA pode errar.",
          you: "Você",
        };

  useEffect(() => {
    if (!aberto) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        requestRef.current?.abort();
        setAberto(false);
      }

      if (event.key !== "Tab") return;

      const items = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled])'
      );

      if (!items?.length) return;

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (!dialogRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      requestRef.current?.abort();
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [aberto]);

  useEffect(() => {
    const content = contentRef.current;

    if (content) {
      content.scrollTop = content.scrollHeight;
    }
  }, [ultimaPergunta, resposta, erro, carregando]);

  const fechar = () => {
    requestRef.current?.abort();
    setAberto(false);
  };

  const enviarPergunta = async (texto = pergunta) => {
    const question = texto.trim();

    if (!question || requestRef.current) return;

    const message = project
      ? question + '\n\nProjeto em foco: "' + project.titulo + '".'
      : question;

    if (message.length > 800) {
      setErro(textos.shorter);
      return;
    }

    const controller = new AbortController();
    requestRef.current = controller;

    setPergunta(question);
    setUltimaPergunta(question);
    setResposta("");
    setErro("");
    setCarregando(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({ message, lang }),
      });

      if (!response.ok) {
        if (!controller.signal.aborted) {
          setErro(
            response.status === 429
              ? textos.limit
              : response.status === 400
                ? textos.shorter
                : response.status === 503
                  ? textos.preparing
                  : textos.error
          );
        }

        return;
      }

      const data: unknown = await response.json();

      if (
        !data ||
        typeof data !== "object" ||
        !("reply" in data) ||
        typeof data.reply !== "string" ||
        !data.reply.trim()
      ) {
        throw new Error("Invalid reply");
      }

      if (!controller.signal.aborted) {
        setResposta(data.reply);
        setPergunta("");
      }
    } catch {
      if (!controller.signal.aborted) {
        setErro(textos.error);
      }
    } finally {
      if (requestRef.current === controller) {
        requestRef.current = null;
        setCarregando(false);
      }
    }
  };

  return (
    <>
      {variant === "floating" ? (
        <button
          type="button"
          aria-label={t.assistant.askAboutMe}
          aria-haspopup="dialog"
          onClick={() => setAberto(true)}
          className="group fixed bottom-5 right-5 z-40 flex h-12 w-12 cursor-pointer items-center overflow-hidden rounded-full border border-[#1d3b48] bg-[#061825]/95 text-[#7ed8bf] shadow-lg shadow-black/25 backdrop-blur transition-all duration-300 hover:w-56 hover:border-[#7ed8bf] focus-visible:w-56 focus-visible:outline-2 focus-visible:outline-[#7ed8bf] sm:bottom-7 sm:right-7"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center text-lg">
            <FontAwesomeIcon icon={faWandMagicSparkles} />
          </span>

          <span className="whitespace-nowrap pr-5 text-sm font-semibold text-slate-200 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            {t.assistant.askAboutMe}
          </span>
        </button>
      ) : (
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => setAberto(true)}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[#356273] bg-[#102d3a] px-3 text-xs font-semibold text-slate-200 transition-colors hover:border-[#7ed8bf] hover:text-[#7ed8bf]"
        >
          {t.assistant.askAI}
          <FontAwesomeIcon icon={faWandMagicSparkles} />
        </button>
      )}

      {aberto &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="assistant-backdrop fixed inset-0 z-[150] flex items-center justify-center bg-[#02090d]/75 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) fechar();
            }}
          >
            <section
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className="assistant-modal flex h-[min(680px,calc(100dvh-2rem))] w-full max-w-[430px] flex-col overflow-hidden rounded-3xl border border-[#1d4b56] bg-[#081f2a] shadow-2xl shadow-black/40"
            >
              <header className="flex items-center justify-between border-b border-[#1d3b48] px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#123b45] text-[#7ed8bf]">
                    <FontAwesomeIcon icon={faWandMagicSparkles} />
                  </span>

                  <div>
                    <h2
                      id={titleId}
                      className="text-sm font-bold text-slate-100"
                    >
                      {t.assistant.title}
                    </h2>

                    <p className="mt-0.5 text-[10px] text-[#a8bcc3]">
                      {t.assistant.guide}
                    </p>
                  </div>
                </div>

                <button
                  ref={closeRef}
                  type="button"
                  onClick={fechar}
                  aria-label={t.assistant.closeAssistant}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-[#102f3b] text-slate-300 hover:text-[#7ed8bf]"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </header>

              <div
                ref={contentRef}
                className="min-h-0 flex-1 overflow-y-auto p-5"
              >
                <div className="mb-5 flex items-center justify-between text-[9px] uppercase tracking-wider text-[#78909a]">
                  <span>{t.assistant.interactive}</span>

                  <span className="rounded-md bg-[#123b45] px-2 py-1 text-[#7ed8bf]">
                    {t.assistant.aiBadge}
                  </span>
                </div>

                {project ? (
                  <div className="assistant-content-enter">
                    <div className="rounded-xl border border-[#28505b] bg-[#102f3b] p-3">
                      <p className="text-[9px] font-semibold uppercase tracking-wider text-[#7ed8bf]">
                        {t.assistant.projectContext}
                      </p>

                      <h3 className="mt-1 text-base font-bold text-slate-100">
                        {project.titulo}
                      </h3>

                      <p className="mt-1 text-[10px] text-[#a8bcc3]">
                        {project.habilidades.join(" · ")}
                      </p>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-200">
                      {project.texto}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <Link
                        href={project.repositorio}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg border border-[#28505b] bg-[#102f3b] px-3 py-2 text-[10px] font-semibold text-slate-100 hover:border-[#7ed8bf]"
                      >
                        {t.assistant.viewRepo}
                      </Link>

                      {project.visualizar && (
                        <Link
                          href={project.visualizar}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-lg border border-[#28505b] bg-[#102f3b] px-3 py-2 text-[10px] font-semibold text-slate-100 hover:border-[#7ed8bf]"
                        >
                          {t.assistant.viewProject}
                        </Link>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={carregando}
                      onClick={() =>
                        void enviarPergunta(
                          t.assistant.suggestedQuestion.replace(
                            "{title}",
                            project.titulo
                          )
                        )
                      }
                      className="mt-4 flex w-full cursor-pointer items-center justify-between rounded-lg border border-[#28505b] px-3 py-3 text-left text-xs text-slate-200 hover:border-[#7ed8bf] disabled:opacity-50"
                    >
                      {t.assistant.howWorks}
                      <FontAwesomeIcon
                        icon={faArrowRight}
                        className="text-[#7ed8bf]"
                      />
                    </button>
                  </div>
                ) : (
                  <div className="assistant-content-enter">
                    <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#123b45] text-sm font-bold text-[#7ed8bf]">
                      &lt;R/&gt;
                    </span>

                    <h3 className="text-2xl font-bold text-slate-100">
                      {t.assistant.meet}
                    </h3>

                    <p className="mt-1 text-xs text-[#a8bcc3]">
                      {t.assistant.tagline}
                    </p>

                    <p className="mt-5 text-sm leading-relaxed text-slate-200">
                      {t.assistant.intro}
                    </p>

                    <div className="mt-5 grid gap-2">
                      {t.assistant.actions.map((action) => (
                        <button
                          key={action.title}
                          type="button"
                          disabled={carregando}
                          onClick={() => void enviarPergunta(action.prompt)}
                          className="group flex cursor-pointer items-center justify-between rounded-xl border border-[#28505b] bg-[#102f3b] px-3 py-3 text-left hover:border-[#7ed8bf] disabled:opacity-50"
                        >
                          <span>
                            <span className="block text-xs font-semibold text-slate-100">
                              {action.title}
                            </span>

                            <span className="mt-1 block text-[10px] text-[#a8bcc3]">
                              {action.subtitle}
                            </span>
                          </span>

                          <FontAwesomeIcon
                            icon={faArrowRight}
                            className="text-[#7ed8bf]"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {ultimaPergunta && (
                  <div className="mt-5 space-y-4">
                    <div className="ml-auto max-w-[85%] rounded-xl bg-[#154f47] p-3">
                      <p className="mb-1 text-[10px] font-semibold text-[#7ed8bf]">
                        {textos.you}
                      </p>

                      <p className="whitespace-pre-wrap break-words text-xs text-slate-100">
                        {ultimaPergunta}
                      </p>
                    </div>

                    {resposta && (
                      <div className="rounded-xl border border-[#1d4b56] bg-[#102f3b] p-3">
                        <p className="mb-2 text-[10px] font-semibold text-[#7ed8bf]">
                          {t.assistant.title}
                        </p>

                        <p
                          className="whitespace-pre-wrap break-words text-xs leading-relaxed text-slate-100"
                          aria-live="polite"
                        >
                          {resposta}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {carregando && (
                  <p role="status" className="mt-4 text-xs text-[#7ed8bf]">
                    {textos.loading}
                  </p>
                )}

                {erro && (
                  <p
                    role="alert"
                    className="mt-4 rounded-xl border border-[#28505b] p-3 text-xs leading-relaxed text-slate-200"
                  >
                    {erro}
                  </p>
                )}
              </div>

              <footer className="border-t border-[#1d3b48] p-4">
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    void enviarPergunta();
                  }}
                  className="flex items-center gap-2 rounded-xl border border-[#1d3b48] bg-[#06151d] p-1.5 focus-within:border-[#7ed8bf]"
                >
                  <input
                    value={pergunta}
                    onChange={(event) => setPergunta(event.target.value)}
                    maxLength={700}
                    readOnly={carregando}
                    autoComplete="off"
                    aria-label={
                      project
                        ? t.assistant.placeholderProject
                        : t.assistant.placeholderGeneral
                    }
                    placeholder={
                      project
                        ? t.assistant.placeholderProject
                        : t.assistant.placeholderGeneral
                    }
                    className="min-w-0 flex-1 bg-transparent px-2 text-xs text-white outline-none placeholder:text-[#78909a]"
                  />

                  <button
                    type="submit"
                    disabled={carregando || !pergunta.trim()}
                    aria-label={t.assistant.send}
                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#7ed8bf] text-[#06221f] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <FontAwesomeIcon icon={faArrowUp} />
                  </button>
                </form>

                <p className="mt-2 px-1 text-[10px] leading-relaxed text-[#a8bcc3]">
                  {textos.privacy}
                </p>
              </footer>
            </section>
          </div>,
          document.body
        )}
    </>
  );
}