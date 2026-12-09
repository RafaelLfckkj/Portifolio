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

          <div className="mt-4">
            <p className="text-[14px] text-[#A8BCC3]">Java · Spring Boot · Next.js · TypeScript</p>
          </div>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
            <Link
              className="inline-flex h-10 items-center justify-center gap-3 rounded-lg bg-[#7ED8BF] px-7 text-sm font-semibold text-gray-100 shadow-lg shadow-[#62a894]/20 transition-colors duration-500 hover:bg-[#4c9f86] hover:text-white"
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
  );
}
