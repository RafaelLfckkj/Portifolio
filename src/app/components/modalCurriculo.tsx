"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowDown,
  faFilePdf,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "./LanguageContext";

interface ModalCurriculoProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ModalCurriculo({ isOpen, onClose }: ModalCurriculoProps) {
  const { t, lang } = useLanguage();

  if (!isOpen) return null;

  function handleDownload(idioma: "pt" | "en") {
    const arquivo = idioma === "pt"
      ? "/Curriculos/curriculo-pt.pdf"
      : "/Curriculos/curriculo-en.pdf";
    const link = document.createElement("a");

    link.href = arquivo;
    link.download = idioma === "pt" ? "Curriculo-Rafael-PT.pdf" : "Curriculo-Rafael-EN.pdf";
    link.click();
    onClose();
  }

  const opcoes = [
    { id: "pt" as const, nome: t.modal.ptName, descricao: t.modal.ptDesc },
    { id: "en" as const, nome: t.modal.enName, descricao: t.modal.enDesc },
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#02090d]/75 p-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-curriculo-title"
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#356273] bg-[#081a27] p-6 shadow-2xl shadow-black/40 sm:p-8"
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#00a8ff] via-[#7ed8bf] to-[#00a8ff]" />

        <button
          type="button"
          onClick={onClose}
          aria-label={t.modal.close}
          className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#356273] text-slate-300 transition-colors hover:border-[#7ed8bf] hover:bg-[#123b45] hover:text-[#7ed8bf]"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>

        <div className="pr-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7ed8bf]">
            {t.modal.eyebrow}
          </p>
          <h2 id="modal-curriculo-title" className="mt-2 text-2xl font-bold text-white">
            {t.modal.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#a8bcc3]">
            {t.modal.subtitle}
          </p>
        </div>

        <div className="mt-7 grid gap-3">
          {opcoes.map((opcao) => (
            <button
              key={opcao.id}
              type="button"
              onClick={() => handleDownload(opcao.id)}
              className={`group flex cursor-pointer items-center justify-between rounded-2xl border bg-[#102d3a] px-4 py-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7ed8bf] hover:bg-[#123b45] ${
                lang === opcao.id ? "border-[#7ed8bf]" : "border-[#1d3b48]"
              }`}
            >
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1d4a4c] text-[#7ed8bf]">
                  <FontAwesomeIcon icon={faFilePdf} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{opcao.nome}</span>
                  <span className="block text-xs text-[#a8bcc3]">{opcao.descricao}</span>
                </span>
              </span>
              <FontAwesomeIcon icon={faArrowDown} className="text-[#7ed8bf] transition-transform group-hover:translate-y-1" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}