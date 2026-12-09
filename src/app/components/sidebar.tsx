"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faXmark,
  faHouse,
  faUser,
  faLightbulb,
  faEnvelope,
  faCode,
} from "@fortawesome/free-solid-svg-icons";

const navigationItems = [
  { label: "Home", href: "/", icon: faHouse },
  { label: "Sobre Mim", href: "/sobre", icon: faUser },
  { label: "Projetos", href: "/projetos", icon: faLightbulb },
  { label: "Contato", href: "/contato", icon: faEnvelope },
];

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname.startsWith(href);
}

export default function Sidebar() {
  const [menuAberto, setMenuAberto] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <aside className="fixed left-8 top-1/2 z-30 hidden h-[min(570px,calc(100vh-4rem))] w-16 -translate-y-1/2 flex-col items-center rounded-2xl bg-[#041521] py-6 text-white shadow-xl shadow-black/20 lg:flex">
        <Link
          href="/"
          aria-label="Ir para a página inicial"
          className="mb-9 text-lg font-bold tracking-tight text-[#7ed8bf] transition-colors hover:text-white"
        >
          &lt;R/&gt;
        </Link>

        <nav aria-label="Navegação principal" className="flex flex-1 flex-col items-center gap-4">
          {navigationItems.map((item) => {
            const active = isActivePath(pathname, item.href);

            return (
              <div key={item.href} className="group/tooltip relative">
                <Link
                  href={item.href}
                  aria-label={item.label}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-200 ${
                    active
                      ? "bg-[#1d4a4c] text-[#7ed8bf] shadow-[0_0_16px_rgba(126,216,191,0.18)]"
                      : "text-white hover:bg-[#12303b] hover:text-[#7ed8bf]"
                  }`}
                >
                  <FontAwesomeIcon icon={item.icon} size="lg" />
                </Link>

                <span className="pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-lg bg-[#071c2a] px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg ring-1 ring-white/10 transition-all duration-200 group-hover/tooltip:ml-4 group-hover/tooltip:opacity-100">
                  {item.label}
                </span>
              </div>
            );
          })}
        </nav>

        <div className="group/tooltip relative">
          <Link
            href="https://github.com/RafaelLfckkj/Portifolio"
            target="_blank"
            rel="noreferrer"
            aria-label="Código no GitHub"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-white transition-all duration-200 hover:bg-[#12303b] hover:text-[#7ed8bf]"
          >
            <FontAwesomeIcon icon={faCode} size="lg" />
          </Link>
          <span className="pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-lg bg-[#071c2a] px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg ring-1 ring-white/10 transition-all duration-200 group-hover/tooltip:ml-4 group-hover/tooltip:opacity-100">
            Código
          </span>
        </div>
      </aside>

      <div className="fixed left-0 top-0 z-40 flex w-full items-center justify-between bg-[#041521]/95 px-5 py-4 text-white backdrop-blur lg:hidden">
        <button
          type="button"
          onClick={() => setMenuAberto(true)}
          aria-label="Abrir menu"
          className="cursor-pointer"
        >
          <FontAwesomeIcon icon={faBars} size="lg" />
        </button>
        <Link href="/" className="text-lg font-bold tracking-tight text-[#7ed8bf]">
          &lt;Rafael/&gt;
        </Link>
      </div>

      {menuAberto && (
        <button
          type="button"
          aria-label="Fechar menu"
          className="fixed inset-0 z-40 cursor-default bg-black/60 lg:hidden"
          onClick={() => setMenuAberto(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-64 flex-col bg-[#071c2a] px-6 py-6 text-white shadow-2xl transition-transform duration-300 lg:hidden ${
          menuAberto ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={() => setMenuAberto(false)}
          aria-label="Fechar menu"
          className="mb-10 self-end cursor-pointer"
        >
          <FontAwesomeIcon icon={faXmark} size="lg" />
        </button>

        <nav aria-label="Navegação mobile">
          <ul className="grid gap-3">
            {navigationItems.map((item) => {
              const active = isActivePath(pathname, item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuAberto(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 font-semibold transition-colors ${
                      active
                        ? "bg-[#1d4a4c] text-[#7ed8bf]"
                        : "hover:bg-[#12303b]"
                    }`}
                  >
                    <FontAwesomeIcon icon={item.icon} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="https://github.com/RafaelLfckkj/Portifolio"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuAberto(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-3 font-semibold transition-colors hover:bg-[#12303b]"
              >
                <FontAwesomeIcon icon={faCode} />
                Código
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
}
