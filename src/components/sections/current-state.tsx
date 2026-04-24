'use client';

import { ScrollReveal } from "@/components/ui/ScrollReveal";

// TODO: atualizar manualmente
const STATE_COUNTERS = [
  {
    number: "12",
    label: "Psicólogos",
    subLabel: "em conversas de descoberta",
    ariaLabel: "12 psicólogos em conversas de descoberta"
  },
  {
    number: "3",
    label: "Universidades",
    subLabel: "contactadas para parcerias",
    ariaLabel: "3 universidades contactadas para parcerias"
  },
  {
    number: "0",
    label: "Linhas de código",
    subLabel: "até validação completa",
    ariaLabel: "0 linhas de código até validação completa"
  },
  {
    number: "∞",
    label: "Cards de caderno",
    subLabel: "que recusamos digitalizar mal",
    ariaLabel: "infinitos cards de caderno que recusamos digitalizar mal"
  }
];

export default function CurrentState() {
  const lastUpdated = new Date().toLocaleDateString('pt-PT');

  return (
    <section className="w-full bg-stone-50 py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <ScrollReveal className="flex flex-col items-center mb-12">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-navy/5 text-navy mb-4">
            Estado atual
          </div>
          <h3 className="font-serif text-2xl text-navy">
            Em construção, sem pressa.
          </h3>
        </ScrollReveal>

        <ScrollReveal className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {STATE_COUNTERS.map((counter, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <span 
                className="font-serif italic text-[56px] text-teal-600 leading-none mb-4"
                aria-label={counter.ariaLabel}
              >
                {counter.number}
              </span>
              <span className="font-sans text-[14px] text-gray-warm uppercase tracking-wide font-medium mb-1">
                {counter.label}
              </span>
              <span className="font-sans text-[13px] text-gray">
                {counter.subLabel}
              </span>
            </div>
          ))}
        </ScrollReveal>

        <ScrollReveal className="mt-16 text-center">
          <p className="font-sans text-[12px] text-gray-warm">
            Última atualização: {lastUpdated}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
