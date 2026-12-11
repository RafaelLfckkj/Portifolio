"use client";

import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import CardProjeto from "../components/cardProjeto";
import { time } from "console";

const categorias = ["Todos", "Front-End", "Back-End", "Full-Stack", "Mobile", "IA"];

const projetos = [
  {
    titulo: "Portfólio",
    texto: "Portfólio pessoal para apresentar meus projetos e habilidades.",
    habilidades: ["Next.js", "TailwindCSS", "TypeScript", "Front-End", "IA"],
    repositorio: "https://github.com/RafaelLfckkj/Portifolio",
    visualizar: "https://rafaellfcportifolio.vercel.app",
    imagem: "/Projetos/ProjetoPortifolioPrint.png",
    categoriaFiltro: ["Front-End", "IA"],
  },
  {
    titulo: "MemoryBotApp",
    texto: "Aplicativo do meu projeto de TCC realizado no terceiro ano do ensino médio.",
    habilidades: ["ReactNative", "TailwindCSS", "TypeScript", "Expo Go", "Mobile"],
    repositorio: "https://github.com/RafaelLfckkj/MemoryBotApp",
    imagem: "/Projetos/MemoryBotAppPrint.png",
    categoriaFiltro: "Mobile",
  },
  {
    titulo: "Agendador de Horários",
    texto: "CRUD de agendamentos feito em Java com Spring Boot.",
    habilidades: ["Java", "Spring Boot", "API REST", "Back-End"],
    repositorio: "https://github.com/RafaelLfckkj/CRUD",
    imagem: "/Projetos/AgendadorHorarioPrint.png",
    categoriaFiltro: "Back-End",
  },
  {
    titulo: "Gerador de Certificados",
    texto: "Gerador de certificados em PNG a partir de um formulário.",
    habilidades: ["Angular", "TailwindCSS", "TypeScript", "Front-End"],
    repositorio: "https://github.com/RafaelLfckkj/GeradorDeCertificados",
    visualizar: "https://gerador-de-certificados-blush.vercel.app",
    imagem: "/Projetos/GeradorCertificados.png",
    categoriaFiltro: "Front-End",
  },
  {
    titulo: "Casa de Hambúrguer",
    texto: "Sistema web de pedidos para hamburgueria - em desenvolvimento.",
    habilidades: ["React.js", "TailwindCSS", "TypeScript", "PostgreSQL", "Node.js", "Full-Stack"],
    repositorio: "https://github.com/RafaelLfckkj/CasaDoHamburguer",
    imagem: "/Projetos/CasaDeHambuguerPrint.png",
    categoriaFiltro: "Full-Stack",
  },
  {
    titulo: "Gerador de QR Code",
    texto: "Gerador de QR Code com armazenamento de imagens na AWS.",
    habilidades: ["Java", "Spring Boot", "Docker", "AWS", "Back-End"],
    repositorio: "https://github.com/RafaelLfckkj/QrCodeGenerator",
    imagem: "/Projetos/GeradorQrCodePrint.png",
    categoriaFiltro: "Back-End",
  },
  {
    titulo: "Dev Burguer",
    texto: "Lanchonete online em React com pedidos via WhatsApp.",
    habilidades: ["React.js", "TailwindCSS", "JavaScript", "Front-End"],
    repositorio: "https://github.com/RafaelLfckkj/HambugeriaCardapio",
    visualizar: "https://hambugeria-cardapio.vercel.app",
    imagem: "/Projetos/DevBurguerPrint.png",
    categoriaFiltro: "Front-End",
  },
  {
    titulo: "Lista de Tarefas",
    texto: "Lista de tarefas com funcionalidades de adição, edição e remoção.",
    habilidades: ["Next.js", "TailwindCSS", "TypeScript", "PostgreSQL", "Prisma", "Full-Stack"],
    repositorio: "https://github.com/RafaelLfckkj/ListaDeTarefas",
    visualizar: "https://lista-de-tarefas-eosin-one.vercel.app",
    imagem: "/Projetos/ListaTarefaPrint.png",
    categoriaFiltro: "Full-Stack",
  },
  {
    titulo: "Xadrez em Java",
    texto: "Jogo de xadrez desenvolvido em Java com interface gráfica.",
    habilidades: ["Java", "Swing", "AWT","Back-End"],
    repositorio: "https://github.com/RafaelLfckkj/Chess",
    imagem: "/Projetos/XadrezJavaPrint.png",
    categoriaFiltro: "Back-End",
  },
];

export default function Projetos() {
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("Todos");

  const projetosVisiveis = useMemo(
    () =>
      projetos.filter((projeto) => {
        const categoriasDoProjeto = Array.isArray(projeto.categoriaFiltro)
          ? projeto.categoriaFiltro
          : [projeto.categoriaFiltro];
        const categoriaCorrespondente =
          categoria === "Todos" || categoriasDoProjeto.includes(categoria);
        const buscaCorrespondente = projeto.titulo
          .toLowerCase()
          .includes(busca.toLowerCase());

        return categoriaCorrespondente && buscaCorrespondente;
      }),
    [busca, categoria]
  );

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1400px] px-4 pb-24 pt-28 sm:px-8 lg:px-28">
      <header>
        <h1 className="text-5xl font-bold tracking-tight text-slate-100 sm:text-6xl">
          Meus Projetos
        </h1>
        <p className="mt-3 text-base text-[#a8bcc3] sm:text-lg">
          Aqui estão alguns dos meus projetos!
        </p>
      </header>

      <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-3xl flex-wrap gap-2">
          {categorias.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategoria(item)}
              className={`h-9 rounded-lg border px-5 text-xs font-semibold transition-colors ${
                categoria === item
                  ? "border-[#7ed8bf] bg-[#7ed8bf] text-[#06221f]"
                  : "border-[#1d3b48] bg-[#0a202c] text-[#a8bcc3] hover:border-[#7ed8bf] hover:text-[#7ed8bf]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <label className="relative block w-full max-w-xs">
          <span className="sr-only">Pesquisar projeto</span>
          <input
            type="search"
            placeholder="Pesquisar Projeto..."
            className="h-11 w-full rounded-xl border border-[#1d3b48] bg-[#0a202c] pl-4 pr-12 text-sm text-white outline-none placeholder:text-[#78909a] focus:border-[#7ed8bf]"
            value={busca}
            onChange={(event) => setBusca(event.target.value)}
          />
          <span className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#06221f] bg-linear-to-r from-teal-300 to-sky-400">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="text-sm text-white" />
          </span>
        </label>
      </div>

      {projetosVisiveis.length > 0 ? (
        <div className="mx-auto mt-10 grid max-w-[1180px] grid-cols-1 gap-6 lg:grid-cols-2">
          {projetosVisiveis.map((projeto) => (
            <CardProjeto
              key={projeto.titulo}
              {...projeto}
              filtroAtivo={categoria}
              buscaAtiva={busca}
            />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-sm text-[#a8bcc3]">
          Nenhum projeto encontrado para essa busca.
        </p>
      )}
    </main>
  );
}
