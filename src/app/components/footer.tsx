"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageContext";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/RafaelLfckkj" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rafaellfckkj/" },
  { label: "Instagram", href: "https://www.instagram.com/rafaellfckkj/" },
  { label: "Discord", href: "https://discord.com/users/583432722924568652" },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer>
      <div className="mx-auto flex w-full max-w-[910px] flex-col gap-5 border-t border-[#7ed8bf] px-0 py-4 pb-16 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
        <div>
          <Link
            href="/"
            className="inline-block text-base font-semibold tracking-tight text-[#a9f2dd] transition-colors duration-200 hover:text-white"
            aria-label={t.footer.goHome}
          >
            &lt;Rafael/&gt;
          </Link>
          <p className="mt-1 text-xs font-medium tracking-wide text-white">
            {t.footer.builtBy}
          </p>
        </div>

        <nav aria-label={t.footer.social}>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 sm:pt-1 lg:gap-x-10">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-medium text-shadow-2xs transition-colors duration-200 hover:text-[#B9CDD0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7ed8bf]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}