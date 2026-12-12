"use client";

import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import CardProjeto from "../components/cardProjeto";
import { Bilingual, same, useLanguage } from "../components/LanguageContext";

// "id" é o valor interno (usado no filtro); "label" é o que aparece no botão
const categorias: { id: string; label: Bilingual }[] = [
  { id: "Todos", label: { pt: "Todos", en: "All" } },
  { id: "Front-End", label: same("Front-End") },
  { id: "Back-End", label: same("Back-End") },
  { id: "Full-Stack", label: same("Full-Stack") },
  { id: "Mobile", label: same("Mobile") },
  { id: "IA", label: { pt: "IA", en: "AI" } },
];

const projetos = [
  {
    titulo: { pt: "Portfólio", en: "Portfolio" },
    texto: {
      pt: "Portfólio pessoal para apresentar meus projetos e habilidades.",
      en: "Personal portfolio to showcase my projects and skills.",
    },
    habilidades: ["Next.js", "TailwindCSS", "TypeScript", "Front-End", "IA"],
    repositorio: "https://github.com/RafaelLfckkj/Portifolio",
    visualizar: "https://rafaellfcportifolio.vercel.app",
    imagem: "/Projetos/ProjetoPortifolioPrint.png",
    categoriaFiltro: ["Front-End", "IA"],
  },
  {
    titulo: same("MemoryBotApp"),
    texto: {
      pt: "Aplicativo do meu projeto de TCC realizado no terceiro ano do ensino médio.",
      en: "App from my capstone project (TCC), built in my third year of high school.",
    },
    habilidades: ["ReactNative", "TailwindCSS", "TypeScript", "Expo Go", "Mobile"],
    repositorio: "https://github.com/RafaelLfckkj/MemoryBotApp",
    imagem: "/Projetos/MemoryBotAppPrint.png",
    categoriaFiltro: "Mobile",
  },
  {
    titulo: { pt: "Agendador de Horários", en: "Appointment Scheduler" },
    texto: {
      pt: "CRUD de agendamentos feito em Java com Spring Boot.",
      en: "Appointment scheduling CRUD built with Java and Spring Boot.",
    },
    habilidades: ["Java", "Spring Boot", "API REST", "Back-End"],
    repositorio: "https://github.com/RafaelLfckkj/CRUD",
    imagem: "/Projetos/AgendadorHorarioPrint.png",
    categoriaFiltro: "Back-End",
  },
  {
    titulo: { pt: "Gerador de Certificados", en: "Certificate Generator" },
    texto: {
      pt: "Gerador de certificados em PNG a partir de um formulário.",
      en: "PNG certificate generator from a form.",
    },
    habilidades: ["Angular", "TailwindCSS", "TypeScript", "Front-End"],
    repositorio: "https://github.com/RafaelLfckkj/GeradorDeCertificados",
    visualizar: "https://gerador-de-certificados-blush.vercel.app",
    imagem: "/Projetos/GeradorCertificados.png",
    categoriaFiltro: "Front-End",
  },
  {
    titulo: { pt: "Casa de Hambúrguer", en: "Burger House" },
    texto: {
      pt: "Sistema web de pedidos para hamburgueria - em desenvolvimento.",
      en: "Web ordering system for a burger restaurant - in development.",
    },
    habilidades: ["React.js", "TailwindCSS", "TypeScript", "PostgreSQL", "Node.js", "Full-Stack"],
    repositorio: "https://github.com/RafaelLfckkj/CasaDoHamburguer",
    imagem: "/Projetos/CasaDeHambuguerPrint.png",
    categoriaFiltro: "Full-Stack",
  },
  {
    titulo: { pt: "Gerador de QR Code", en: "QR Code Generator" },
    texto: {
      pt: "Gerador de QR Code com armazenamento de imagens na AWS.",
      en: "QR Code generator with image storage on AWS.",
    },
    habilidades: ["Java", "Spring Boot", "Docker", "AWS", "Back-End"],
    repositorio: "https://github.com/RafaelLfckkj/QrCodeGenerator",
    imagem: "/Projetos/GeradorQrCodePrint.png",
    categoriaFiltro: "Back-End",
  },
  {
    titulo: same("Dev Burguer"),
    texto: {
      pt: "Lanchonete online em React com pedidos via WhatsApp.",
      en: "Online snack bar built with React, with orders via WhatsApp.",
    },
    habilidades: ["React.js", "TailwindCSS", "JavaScript", "Front-End"],
    repositorio: "https://github.com/RafaelLfckkj/HambugeriaCardapio",
    visualizar: "https://hambugeria-cardapio.vercel.app",
    imagem: "/Projetos/DevBurguerPrint.png",
    categoriaFiltro: "Front-End",
  },
  {
    titulo: { pt: "Lista de Tarefas", en: "To-Do List" },
    texto: {
      pt: "Lista de tarefas com funcionalidades de adição, edição e remoção.",
      en: "To-do list with add, edit and remove features.",
    },
    habilidades: ["Next.js", "TailwindCSS", "TypeScript", "PostgreSQL", "Prisma", "Full-Stack"],
    repositorio: "https://github.com/RafaelLfckkj/ListaDeTarefas",
    visualizar: "https://lista-de-tarefas-eosin-one.vercel.app",
    imagem: "/Projetos/ListaTarefaPrint.png",
    categoriaFiltro: "Full-Stack",
  },
  {
    titulo: { pt: "Xadrez em Java", en: "Chess in Java" },
    texto: {
      pt: "Jogo de xadrez desenvolvido em Java com interface gráfica.",
      en: "Chess game built in Java with a graphical interface.",
    },
    habilidades: ["Java", "Swing", "AWT", "Back-End"],
    repositorio: "https://github.com/RafaelLfckkj/Chess",
    imagem: "/Projetos/XadrezJavaPrint.png",
    categoriaFiltro: "Back-End",
  },
];

export default function Projetos() {
  const { t, lang } = useLanguage();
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
        const buscaCorrespondente = projeto.titulo[lang]
          .toLowerCase()
          .includes(busca.toLowerCase());

        return categoriaCorrespondente && buscaCorrespondente;
      }),
    [busca, categoria, lang]
  );

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1400px] px-4 pb-24 pt-28 sm:px-8 lg:px-28">
      <header>
        <h1 className="text-5xl font-bold tracking-tight text-slate-100 sm:text-6xl">
          {t.projects.title}
        </h1>
        <p className="mt-3 text-base text-[#a8bcc3] sm:text-lg">
          {t.projects.subtitle}
        </p>
      </header>

      <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-3xl flex-wrap gap-2">
          {categorias.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategoria(item.id)}
              className={`h-9 rounded-lg border px-5 text-xs font-semibold transition-colors ${
                categoria === item.id
                  ? "border-[#7ed8bf] bg-[#7ed8bf] text-[#06221f]"
                  : "border-[#1d3b48] bg-[#0a202c] text-[#a8bcc3] hover:border-[#7ed8bf] hover:text-[#7ed8bf]"
              }`}
            >
              {item.label[lang]}
            </button>
          ))}
        </div>

        <label className="relative block w-full max-w-xs">
          <span className="sr-only">{t.projects.searchLabel}</span>
          <input
            type="search"
            placeholder={t.projects.searchPlaceholder}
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
              key={projeto.titulo.pt}
              {...projeto}
              titulo={projeto.titulo[lang]}
              texto={projeto.texto[lang]}
              filtroAtivo={categoria}
              buscaAtiva={busca}
            />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-sm text-[#a8bcc3]">
          {t.projects.empty}
        </p>
      )}
    </main>
  );
}