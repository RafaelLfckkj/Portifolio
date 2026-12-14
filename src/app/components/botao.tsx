interface BotaoProps {
  texto: string
  icone: IconDefinition
}

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import { IconDefinition } from "@fortawesome/fontawesome-svg-core"

export default function Botao({texto, icone}: BotaoProps){
    return(
        <div className="inline-flex cursor-pointer items-center gap-3 rounded-xl border border-[#356273] bg-[#102d3a] px-5 py-3 text-sm font-semibold text-slate-100 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7ed8bf] hover:bg-[#123b45] hover:text-[#7ed8bf]">
            <p>{texto}</p>
            <FontAwesomeIcon icon={icone} className="text-lg"/>
        </div>
    )
}
