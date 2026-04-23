'use client';

import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function Hero() {
  return (
    <section className="w-full">
      <ScrollReveal className="px-6 md:px-8 py-20 md:py-24 max-w-5xl mx-auto flex flex-col items-start gap-8">
        <div className="inline-flex items-center rounded-full border border-stone-200 px-3 py-1 text-sm font-medium text-gray-warm bg-white shadow-sm">
          A construir, em público, desde Abril 2026
        </div>
        
        <h1 className="font-serif text-5xl md:text-6xl text-navy leading-[1.05] max-w-3xl">
          A cada sessão, dez minutos perdidos a recuperar contexto. E o caderno continua a fechar.
        </h1>
        
        <p className="text-base md:text-lg text-ink leading-relaxed max-w-2xl">
          Mensana é um espaço digital entre sessões, construído com psicólogos licenciados em Portugal. Devolve ao consultório o que o caderno perde — sem substituir uma vírgula do trabalho clínico.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
          <a href="#contacto" onClick={() => {
            if (typeof window !== 'undefined' && window.plausible) {
              window.plausible('cta_click', { props: { location: 'hero_primary' } });
            }
          }} className="inline-flex items-center justify-center bg-navy text-white hover:bg-teal font-medium text-base h-12 px-8 rounded-md transition-colors w-full sm:w-auto">
            Sou psicólogo/a · quero conversar
          </a>
          <a href="#newsletter" onClick={() => {
            if (typeof window !== 'undefined' && window.plausible) {
              window.plausible('cta_click', { props: { location: 'hero_secondary' } });
            }
          }} className="inline-flex items-center justify-center border border-navy text-navy bg-transparent hover:bg-navy hover:text-white font-medium text-base h-12 px-8 rounded-md transition-colors w-full sm:w-auto">
            Acompanhar a construção
          </a>
        </div>
        
        <p className="text-sm text-gray-warm mt-4 md:mt-8">
          Nota: Estou a falar com psicólogos antes de escrever uma linha de código que não sirva para nada.
        </p>
      </ScrollReveal>
    </section>
  );
}
