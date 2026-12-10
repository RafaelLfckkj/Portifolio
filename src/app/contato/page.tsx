"use client";

import { useState } from "react";
import ModalCurriculo from "../components/modalCurriculo";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedin,
  faInstagram,
  faDiscord,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";
import {
  faArrowUpRightFromSquare,
  faDownload,
} from "@fortawesome/free-solid-svg-icons";
import Botao from "../components/botao";

export default function Contato() {
  const [modalAberto, setModalAberto] = useState(false);
  return (
    <div className="mb-30 mt-30 w-full sm:mt-0">
      <div className="mb-50 items-center justify-center text-center md:mt-30">
        <h1 className="mt-10 mb-10 text-4xl font-bold text-principal sm:text-5xl">
          ONDE VOCÊ PODE ME <br /> ENCONTRAR?
        </h1>

        <p className="mb-10 text-3xl font-bold">
          Sinta-se à vontade para se <span className="text-principal">conectar</span>
          <br />e <span className="text-principal">conversar</span> comigo
        </p>

        <div className="mb-15 text-3xl">
          <Link href="https://github.com/RafaelLfckkj" target="_blank" rel="noreferrer">
            <FontAwesomeIcon icon={faGithub} className="mr-5 cursor-pointer duration-150 hover:text-[33px] hover:text-black" />
          </Link>
          <Link href="https://www.linkedin.com/in/rafaellfckkj/" target="_blank" rel="noreferrer">
            <FontAwesomeIcon icon={faLinkedin} className="mr-5 cursor-pointer duration-150 hover:text-[33px] hover:text-blue-500" />
          </Link>
          <Link href="https://www.instagram.com/rafaellfckkj/" target="_blank" rel="noreferrer">
            <FontAwesomeIcon icon={faInstagram} className="mr-5 cursor-pointer duration-150 hover:text-[33px] hover:text-pink-400" />
          </Link>
          <Link href="https://discord.com/users/583432722924568652" target="_blank" rel="noreferrer">
            <FontAwesomeIcon icon={faDiscord} className="cursor-pointer duration-150 hover:text-[33px] hover:text-blue-600" />
          </Link>
        </div>

        <div className="grid items-center justify-center gap-16 sm:flex">
          <button type="button" onClick={() => setModalAberto(true)}>
            <Botao texto="Baixar Currículo" icone={faDownload} />
          </button>
          <Link href="https://wa.me/5511948751574" target="_blank" rel="noreferrer">
            <Botao texto="Vamos Conversar" icone={faWhatsapp} />
          </Link>
        </div>
      </div>

      <section className="mx-auto w-[94%] max-w-6xl">
        <h2 className="text-center text-4xl font-bold">
          ME MANDE UMA<br />MENSAGEM
        </h2>

        <div className="mt-14 grid items-center gap-8 lg:grid-cols-[minmax(0,430px)_minmax(0,1fr)] lg:gap-12">
          <div className="rounded-2xl border border-[#1d3b48] bg-[#0a202c] p-5 shadow-xl shadow-black/10 sm:p-6">
            <h3 className="text-2xl font-bold leading-tight text-slate-100 sm:text-3xl">
              Me mande uma
              <br />
              mensagem
            </h3>

            <form action="https://formspree.io/f/mwvdbwjr" method="POST" className="mt-8 space-y-4">
              <label className="block text-[11px] font-medium text-slate-300">
                Email
                <input
                  name="email"
                  required
                  type="email"
                  placeholder="Digite Seu Email..."
                  className="mt-1.5 h-9 w-full rounded-md border border-[#1d3b48] bg-[#061825] px-3 text-xs text-white outline-none placeholder:text-[#78909a] focus:border-[#7ed8bf]"
                />
              </label>

              <label className="block text-[11px] font-medium text-slate-300">
                Mensagem
                <textarea
                  name="message"
                  required
                  placeholder="Digite sua mensagem..."
                  className="mt-1.5 h-24 w-full resize-none rounded-md border border-[#1d3b48] bg-[#061825] px-3 py-3 text-xs text-white outline-none placeholder:text-[#78909a] focus:border-[#7ed8bf]"
                />
              </label>

              <button type="submit" className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#7ed8bf] text-xs font-semibold text-[#06221f] transition-colors hover:bg-[#a1f1d9]">
                Enviar mensagem
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </button>
            </form>
          </div>

          <div>
            <section className="overflow-hidden rounded-lg border border-[#1d3b48] bg-[#011522] shadow-xl shadow-black/10">
              <div className="flex h-9 items-center gap-1.5 border-b border-[#1a1d2b] bg-[#090b13] px-3">
                <span className="h-2 w-2 rounded-full bg-red-500" />
                <span className="h-2 w-2 rounded-full bg-yellow-400" />
                <span className="h-2 w-2 rounded-full bg-green-500" />
                <span className="ml-2 text-[10px] font-mono text-[#7ed8bf]">developer.js</span>
              </div>

              <div className="min-h-80 overflow-auto p-5 font-mono text-sm leading-7 text-slate-300 sm:p-7 sm:text-base sm:leading-8">
                <p><span className="text-purple-400">const</span> <span className="text-yellow-300">developer</span> <span className="text-white">= &#123;</span></p>
                <p className="pl-5"><span className="text-blue-400">name:</span> <span className="text-green-400">&quot;Rafael de Oliveira&quot;</span>,</p>
                <p className="pl-5"><span className="text-blue-400">role:</span> <span className="text-green-400">&quot;Full Stack Developer&quot;</span>,</p>
                <p className="pl-5"><span className="text-blue-400">skills:</span> <span className="text-green-400">[&quot;Java&quot;, &quot;Node.js&quot;, &quot;Next.js&quot;]</span>,</p>
                <p className="pl-5"><span className="text-blue-400">passion:</span> <span className="text-green-400">&quot;Criar soluções&quot;</span>,</p>
                <p className="pl-5"><span className="text-blue-400">code:</span> <span className="text-white">() =&gt;</span> <span className="text-green-400">&quot;Sempre aprendendo!&quot;</span></p>
                <p className="text-white">&#125;;</p>
              </div>
            </section>
          </div>
        </div>
      </section>

      <ModalCurriculo isOpen={modalAberto} onClose={() => setModalAberto(false)} />
    </div>
  );
}
