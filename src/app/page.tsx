"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Typed from "typed.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";

export default function Home() {
  const elementoDigitando = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!elementoDigitando.current) return;

    const typed = new Typed(elementoDigitando.current, {
      strings: [
        "Técnico em TI",
        "Ciência da Computação",
        "Desenvolvedor Full-Stack",
        "CyberSecurity",
        "Cloud Computing",
        "Sempre em foco!",
      ],
      typeSpeed: 85,
      backSpeed: 45,
      backDelay: 1500,
      loop: true,
      showCursor: false,
    });

    return () => typed.destroy();
  }, []);

  return (
    <div>
      <section className="mx-auto flex min-h-[calc(100vh-7rem)] w-full max-w-6xl items-center px-6 pb-10 pt-24 sm:px-10 lg:min-h-[calc(100vh-8rem)] lg:pl-28 lg:pr-16 lg:pt-10">
        <div className="grid w-full items-center gap-12 md:grid-cols-[1fr_auto] md:gap-10 lg:gap-20">
          <div className="max-w-xl text-center md:text-left">
            <p className="text-sm font-medium tracking-wide text-slate-300 sm:text-base">
              Olá, eu me chamo
            </p>
            <h1 className="mt-1 text-4xl font-bold leading-[0.98] tracking-tight text-slate-100 sm:text-5xl lg:text-[3.25rem]">
              Rafael de
              <span className="block text-[#7ed8bf]">Oliveira</span>
            </h1>

            <div className="mt-4 h-8 text-lg font-medium text-[#7ed8bf] sm:text-xl lg:text-2xl">
              <span ref={elementoDigitando} />
            </div>

            <p className="mt-4 text-sm text-[#a8bcc3] sm:text-[14px]">
              Java · Spring Boot · Next.js · TypeScript
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
              <Link
                className="inline-flex h-10 items-center justify-center gap-3 rounded-lg bg-[#7ed8bf] px-7 text-sm font-semibold text-black shadow-lg shadow-[#62a894]/20 transition-colors duration-500 hover:bg-[#4c9f86] hover:text-white"
                href="/projetos"
              >
                Ver Projetos
                <FontAwesomeIcon icon={faAngleRight} />
              </Link>

              <Link
                className="inline-flex h-10 items-center justify-center rounded-lg border border-[#62a894] bg-[#05131e]/70 px-7 text-sm font-bold text-slate-100 transition-colors duration-300 hover:bg-[#62a894]/15"
                href="https://wa.me/5511948751574"
              >
                Fale Comigo
              </Link>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="h-64 w-64 overflow-hidden rounded-full border-2 border-[#7ed8bf] shadow-[0_0_28px_rgba(98,168,148,0.35)] transition-transform duration-500 hover:scale-[1.03] sm:h-72 sm:w-72 lg:h-[min(34vw,320px)] lg:w-[min(34vw,320px)]">
              <Image
                src="/Home/eumesmo.jpg"
                alt="Foto de perfil do Rafael"
                width={400}
                height={400}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="sobre"
        className="mx-auto grid min-h-[calc(100vh-7rem)] w-full max-w-6xl scroll-mt-10 items-center gap-10 px-6 py-20 sm:px-10 md:grid-cols-[0.9fr_1.2fr] lg:gap-20 lg:pl-28 lg:pr-16"
      >
        <div className="flex justify-center md:justify-start">
          <Image
            src="/Home/remoteCoding.png"
            alt="Pessoa programando em um computador"
            width={500}
            height={400}
            className="h-auto w-full max-w-[430px] object-contain"
          />
        </div>

        <div className="max-w-2xl text-left">
          <h2 className="uppercase text-3xl font-black leading-tight text-[#7ed8bf] sm:text-4xl lg:text-[2rem]">
            Um Pouco Mais Sobre mim
          </h2>

          <div className="mt-9 space-y-5 text-base leading-[1.25] text-slate-100 sm:text-lg lg:text-base font-bold">
            <p>
              <span className="text-[#7ed8bf]">Me apaixonei</span> pela
              tecnologia desde criança, e sigo sempre em busca de aprender
              <span className="text-[#7ed8bf]"> novas tecnologias</span> e
              coisas diferentes.
            </p>

            <p>
              <span className="text-[#7ed8bf]">Hoje o foco é</span> me
              aprofundar em <span className="text-[#7ed8bf]">Cloud Computing</span> e
              <span className="text-[#7ed8bf]"> CyberSegurança</span> para,
              futuramente, me tornar um
              <span className="text-[#7ed8bf]"> Cloud Engineer</span> ou
              <span className="text-[#7ed8bf]"> CyberSecurity</span>. 💻
            </p>

            <p>
              <span className="text-[#7ed8bf]">Fora do código</span>, música e
              videogame são <span className="text-[#7ed8bf]">meus momentos</span> de
              recarregar as energias, e acabam sendo grande fonte de inspiração
              pra <span className="text-[#7ed8bf]">manter a criatividade</span> e o
              foco nos projetos que desenvolvo. 🤘🏽
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
