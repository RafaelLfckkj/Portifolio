"use client";

import { useEffect, useId, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faDownload,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "./LanguageContext";

interface CardCertificadosProps {
  titulo: string;
  habilidades: string;
  certificadoUrl?: string;
}

export default function CardCertificados({
  titulo,
  habilidades,
  certificadoUrl,
}: CardCertificadosProps) {
  const { t } = useLanguage();
  const [modalAberto, setModalAberto] = useState(false);
  const tituloId = useId();

  useEffect(() => {
    if (!modalAberto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModalAberto(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalAberto]);

  return (
    <>
      <article className="flex w-full max-w-[340px] items-center justify-between rounded-lg border border-slate-400 bg-[#0a202c] px-3 py-3 transition-all duration-200 hover:border-[#7ed8bf] hover:bg-[#0d2937]">
        <div className="min-w-0 pr-3">
          <p className="text-[9px] font-semibold uppercase tracking-wider text-[#7ed8bf]">
            {titulo}
          </p>
          <p className="mt-1 truncate text-xs text-slate-100">{habilidades}</p>
        </div>

        <button
          type="button"
          onClick={() => setModalAberto(true)}
          aria-label={t.certificate.viewAria.replace("{name}", habilidades)}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs text-slate-400 transition-colors hover:bg-[#1d4a4c] hover:text-[#7ed8bf] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ed8bf]"
        >
          <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
        </button>
      </article>

      {modalAberto && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setModalAberto(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={tituloId}
            className="flex h-[min(85vh,720px)] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#356273] bg-[#061825] shadow-2xl"
          >
            <header className="flex items-center justify-between gap-4 border-b border-[#1d3b48] px-5 py-4">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7ed8bf]">
                  {titulo}
                </p>
                <h2
                  id={tituloId}
                  className="truncate text-base font-semibold text-white"
                >
                  {habilidades}
                </h2>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {certificadoUrl && (
                  <>
                    <a
                      href={certificadoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hidden items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:bg-[#12303b] hover:text-[#7ed8bf] sm:flex"
                    >
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                      {t.certificate.open}
                    </a>
                    <a
                      href={certificadoUrl}
                      download
                      className="hidden items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:bg-[#12303b] hover:text-[#7ed8bf] sm:flex"
                    >
                      <FontAwesomeIcon icon={faDownload} />
                      {t.certificate.download}
                    </a>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setModalAberto(false)}
                  aria-label={t.certificate.close}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-[#12303b] hover:text-white"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
            </header>

            <div className="min-h-0 flex-1 bg-[#0b1720] p-3 sm:p-5">
              {certificadoUrl ? (
                <iframe
                  src={certificadoUrl}
                  title={t.certificate.previewTitle.replace("{name}", habilidades)}
                  className="h-full w-full rounded-lg border border-[#1d3b48] bg-white"
                />
              ) : (
                <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-[#356273] px-6 text-center">
                  <div>
                    <p className="font-semibold text-[#7ed8bf]">
                      {t.certificate.missingTitle}
                    </p>
                    <p className="mt-2 max-w-md text-sm text-slate-400">
                      {t.certificate.missingText}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}