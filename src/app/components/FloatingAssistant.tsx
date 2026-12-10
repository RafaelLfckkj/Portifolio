"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWandMagicSparkles } from "@fortawesome/free-solid-svg-icons";

export default function FloatingAssistant() {
  return (
    <button
      type="button"
      aria-label="Pergunte sobre mim — assistente em breve"
      title="Assistente em breve"
      className="group fixed bottom-5 right-5 z-40 flex h-12 w-12 cursor-not-allowed items-center overflow-hidden rounded-full border border-[#1d3b48] bg-[#061825]/95 text-[#7ed8bf] shadow-lg shadow-black/25 backdrop-blur transition-all duration-300 hover:w-56 hover:border-[#7ed8bf] sm:bottom-7 sm:right-7"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center text-lg">
        <FontAwesomeIcon icon={faWandMagicSparkles} />
      </span>
      <span className="whitespace-nowrap pr-5 text-sm font-semibold text-slate-200 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        Pergunte sobre mim
      </span>
    </button>
  );
}
