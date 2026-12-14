interface CardCarreiraProps {
  categoria: string;
  titulo: string;
  instituicao: string;
  periodo?: string;
  status: string;
  concluido?: boolean;
}

export default function CardCarreira({
  categoria,
  titulo,
  instituicao,
  periodo,
  status,
  concluido = false,
}: CardCarreiraProps) {
  return (
    <article className="relative grid gap-4 rounded-2xl border border-[#1d3b48] bg-[#0a202c] px-4 py-5 transition-all duration-300 hover:border-[#7ed8bf] hover:bg-[#0d2937] sm:px-5 md:grid-cols-[1fr_250px] md:items-center lg:px-6">
      <span
        className={`absolute -left-[1.85rem] top-6 h-3 w-3 rounded-full border-2 border-[#071c2a] ${
          concluido ? "bg-[#7ed8bf]" : "bg-[#54727b]"
        }`}
        aria-hidden="true"
      />

      <div>
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#7ed8bf]">
          {categoria}
        </p>
        <h3 className="mt-2 text-base font-semibold text-slate-100 sm:text-lg">
          {titulo}
        </h3>
        <p className="mt-2 text-xs text-[#a8bcc3]">{instituicao}</p>
      </div>

      <div className="text-xs text-[#a8bcc3] md:text-left">
        {periodo && <p>{periodo}</p>}
        <p className={`mt-2 ${concluido ? "text-[#7ed8bf]" : "text-[#a8bcc3]"}`}>
          {status}
        </p>
      </div>
    </article>
  );
}
