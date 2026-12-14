import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { IconType } from "react-icons";

interface Skill {
  icone: IconDefinition | IconType;
  nome: string;
  tipo?: "fa" | "ri";
}

interface CardSkillExProps {
  titulo: string;
  habilidades: Skill[];
}

export default function CardSkillEx({ titulo, habilidades }: CardSkillExProps) {
  return (
    <article className="group flex min-h-44 w-[290px] max-w-full flex-col rounded-2xl border border-[#1d3b48] bg-[#061825]/90 p-4 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-[#ffffff] hover:shadow-[#62a894]/10">
      <h3 className="text-center text-lg font-bold text-[#7ed8bf]">{titulo}</h3>

      <div className="mt-5 grid grid-cols-4 justify-items-center gap-3">  
        {habilidades.map((skill) => {
          const Icone = skill.icone as IconType;

          return (
            <div key={skill.nome} className="group/icon relative">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b2635] text-slate-200 transition-all duration-200 group-hover/icon:bg-[#1d4a4c] group-hover/icon:text-[#7ed8bf]">
                {skill.tipo === "ri" ? (
                  <Icone className="text-xl" />
                ) : (
                  <FontAwesomeIcon
                    icon={skill.icone as IconDefinition}
                    className="text-xl"
                  />
                )}
              </div>

              <span className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#071c2a] px-2.5 py-1.5 text-[11px] font-medium text-white opacity-0 shadow-lg ring-1 ring-white/10 transition-opacity duration-200 group-hover/icon:opacity-100">
                {skill.nome}
              </span>
            </div>
          );
        })}
      </div>
    </article>
  );
}
