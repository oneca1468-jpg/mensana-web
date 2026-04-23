import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function Problem() {
  return (
    <section className="bg-white w-full border-t border-b border-stone-200">
      <ScrollReveal className="px-6 md:px-8 py-20 md:py-24 max-w-5xl mx-auto flex flex-col items-start gap-8">
        <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-accent text-teal">
          O problema
        </div>
        
        <h2 className="font-serif text-3xl md:text-4xl text-navy max-w-3xl leading-[1.3]">
          Existe um buraco entre consultas. Quem paga o buraco é o paciente.
        </h2>
        
        <div className="flex flex-col gap-6 max-w-3xl mt-4">
          <p className="text-base md:text-lg text-ink leading-relaxed">
            Entre sessões passam 7 ou 14 dias. O paciente vive. Chora, dorme mal, tem uma discussão, uma boa notícia, uma crise às 3 da manhã. Nenhuma dessas coisas entra com ele na próxima consulta — porque ele já não se lembra de metade, distorce a outra metade, e o psicólogo começa cada sessão às cegas.
          </p>
          <p className="text-base md:text-lg text-ink leading-relaxed">
            O problema não é falta de tecnologia. É que toda a tecnologia para saúde mental foi construída sem psicólogos — apps que substituem terapia, chatbots que dão conselhos, trackers genéricos. O consultório continua em papel e memória.
          </p>
        </div>
        
        <blockquote className="mt-8 border-l-4 border-teal pl-6 italic text-gray-warm text-lg max-w-2xl bg-cream/30 py-2 pr-4 rounded-r-md">
          &quot;Há 40 anos os hospitais informatizaram-se. Os consultórios de psicólogos correm ainda em caderno e Excel.&quot;
        </blockquote>
      </ScrollReveal>
    </section>
  );
}
