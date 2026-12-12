"use client";

import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import {
  faArrowUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";
import AIAssistantPopup from "./AIAssistantPopup";
import { useLanguage } from "./LanguageContext";

interface CardProjetoProps {
  titulo: string;
  texto: string;
  habilidades: string[];
  repositorio: string;
  visualizar?: string;
  imagem: string;
  categoriaFiltro: string | string[];
  filtroAtivo: string;
  buscaAtiva: string;
}

export default function CardProjeto({
  titulo,
  texto,
  habilidades,
  repositorio,
  visualizar,
  imagem,
  categoriaFiltro,
  filtroAtivo,
  buscaAtiva,
}: CardProjetoProps) {
  const { t } = useLanguage();

  const categoriasDoProjeto = Array.isArray(categoriaFiltro)
    ? categoriaFiltro
    : [categoriaFiltro];
  const combinaCategoria =
    filtroAtivo === "Todos" || categoriasDoProjeto.includes(filtroAtivo);
  const combinaBusca = titulo.toLowerCase().includes(buscaAtiva.toLowerCase());

  if (!combinaCategoria || !combinaBusca) return null;

  return (
    <article className="group flex w-full max-w-[570px] flex-col overflow-hidden rounded-2xl border border-slate-400 bg-[#0a202c] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-[#7ed8bf] hover:shadow-[#7ed8bf]/10">
      <div className="relative aspect-[2.35/1] w-full overflow-hidden border-b border-[#1d3b48] bg-[#132631]">
        <Image
          src={imagem}
          alt={t.card.projectImageAlt.replace("{title}", titulo)}
          fill
          sizes="(max-width: 768px) 100vw, 570px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="text-xl font-semibold text-slate-100 sm:text-2xl">
          {titulo}
        </h2>
        <p className="mt-2 min-h-10 text-sm leading-relaxed text-[#a8bcc3]">
          {texto}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {habilidades.map((habilidade) => (
            <span
              key={habilidade}
              className="rounded-md bg-[#123b36] px-3 py-1 text-[11px] font-medium text-[#7ed8bf]"
            >
              {habilidade}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          <Link
            href={repositorio}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#356273] bg-[#102d3a] px-3 text-xs font-semibold text-slate-200 transition-colors hover:border-[#7ed8bf] hover:text-[#7ed8bf]"
          >
            {t.card.repo}
            <FontAwesomeIcon icon={faGithub} />
          </Link>

          <AIAssistantPopup
            variant="card"
            project={{
              titulo,
              texto,
              habilidades,
              repositorio,
              visualizar,
            }}
          />

          {visualizar && (
            <Link
              href={visualizar}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#7ed8bf] px-4 text-xs font-bold text-[#06221f] transition-colors hover:bg-[#a1f1d9]"
            >
              {t.card.view}
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}