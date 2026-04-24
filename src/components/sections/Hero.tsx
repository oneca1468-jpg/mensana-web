'use client';

import { MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function Hero() {
  return (
    <section className="w-full">
      <ScrollReveal className="px-6 md:px-8 py-20 md:py-24 max-w-5xl mx-auto flex flex-col items-start gap-8">
        <div className="flex flex-wrap gap-2">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-[13px] font-medium bg-teal/10 text-teal-700">
            Co-construído com psicólogos licenciados
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium bg-stone-100 text-gray-warm">
            <MapPin className="w-3 h-3" />
            Portugal · EU
          </div>
        </div>
        
        <h1 className="font-serif text-5xl md:text-6xl text-navy leading-[1.05] max-w-3xl">
          A cada sessão, dez minutos perdidos a recuperar contexto. <span className="italic text-teal-600">E o caderno continua a fechar.</span>
        </h1>
        
        <p className="text-base md:text-lg text-ink leading-relaxed max-w-2xl">
          Mensana é uma infraestrutura clínica entre sessões, construída com psicólogos licenciados em Portugal. Devolve ao consultório o que o caderno perde — sem substituir uma vírgula do trabalho clínico.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
          <Link href="#contacto" onClick={() => {
            if (typeof window !== 'undefined' && window.plausible) {
              window.plausible('cta_click', { props: { location: 'hero_primary' } });
            }
          }} className="inline-flex items-center justify-center bg-navy text-white hover:bg-teal font-medium text-base h-12 px-8 rounded-md transition-colors w-full sm:w-auto">
            Sou psicólogo/a · quero conversar
          </Link>
          <Link href="#newsletter" onClick={() => {
            if (typeof window !== 'undefined' && window.plausible) {
              window.plausible('cta_click', { props: { location: 'hero_secondary' } });
            }
          }} className="inline-flex items-center justify-center border border-navy text-navy bg-transparent hover:bg-navy hover:text-white font-medium text-base h-12 px-8 rounded-md transition-colors w-full sm:w-auto">
            Acompanhar a construção
          </Link>
        </div>
        
        <div className="mt-8 pt-8 border-t border-stone-200 flex flex-row gap-4 items-center w-full max-w-2xl">
          <div className="relative w-12 h-12 rounded-full overflow-hidden border border-stone-200 bg-stone-100 flex-shrink-0">
            <Image 
              src="/team/founder-placeholder.svg" 
              alt="Fundador — Eduardo"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            {/* TODO: Confirmar apelido do Eduardo */}
            <span className="font-sans font-medium text-[14px] text-navy">Eduardo [APELIDO-A-CONFIRMAR] · fundador, Mensana</span>
            <span className="font-sans text-[13px] text-gray-warm mt-0.5">A falar com psicólogos desde Janeiro 2026. A construir a seguir.</span>
            <a 
              href="https://www.linkedin.com/in/eduardo-mensana/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-600 hover:text-teal-700 text-sm underline-offset-4 hover:underline transition-colors mt-1 w-fit"
            >
              LinkedIn →
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
