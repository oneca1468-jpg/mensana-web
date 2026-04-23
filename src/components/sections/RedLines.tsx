import { ScrollReveal } from "@/components/ui/ScrollReveal";

const redLines = [
  {
    title: "Nunca vai substituir o psicólogo.",
    description: "Não há ‘terapia com IA’ nem ‘diagnóstico automático’.",
  },
  {
    title: "Nunca vai guardar dados fora da Europa.",
    description: "Hosting 100% EU, GDPR Art. 9 levado a sério, self-hosting de LLMs para dados sensíveis.",
  },
  {
    title: "Nunca vai mostrar publicidade.",
    description: "Nenhuma. Os teus pacientes não são produto.",
  },
  {
    title: "Nunca vai interpretar clinicamente por ti.",
    description: "Sumariza, sinaliza, organiza — nunca conclui.",
  },
  {
    title: "Nunca vai lançar sem validação clínica.",
    description: "Co-construção com psicólogos licenciados antes de qualquer linha de produção.",
  },
];

export default function RedLines() {
  return (
    <section className="bg-navy text-white">
      <ScrollReveal className="px-6 md:px-8 py-20 md:py-24 max-w-5xl mx-auto flex flex-col items-start gap-12">
        <div className="flex flex-col gap-6">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-white/10 text-teal-soft w-max">
            Linhas vermelhas
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-white max-w-3xl leading-[1.3]">
            Cinco coisas que o Mensana nunca vai fazer.
          </h2>
        </div>

        <div className="flex flex-col gap-8 w-full">
          {redLines.map((line, index) => (
            <div key={index} className="flex gap-4">
              <span className="text-teal-soft font-serif text-xl md:text-2xl mt-0.5">{(index + 1).toString().padStart(2, '0')}.</span>
              <div className="flex flex-col gap-1">
                <h3 className="font-sans font-semibold text-lg md:text-xl text-white">
                  {line.title}
                </h3>
                <p className="text-base text-gray-300 leading-relaxed max-w-2xl">
                  {line.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
