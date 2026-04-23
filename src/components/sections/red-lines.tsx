"use client";

import { m, LazyMotion, domAnimation } from "framer-motion";
import Link from "next/link";
import { NoiseOverlay } from "@/components/ui/noise-overlay";
import { RedLineItem } from "./red-line-item";

const redLinesData = [
  {
    number: "01",
    title: "Nunca vai substituir o psicólogo.",
    subtitle: "Não há terapia com IA. Não há diagnóstico automático. O Mensana para exactamente onde o trabalho clínico começa — e nunca pretendeu ir mais além.",
    linkText: "Ver âmbito de uso",
    linkHref: "/seguranca#escopo"
  },
  {
    number: "02",
    title: "Nunca vai armazenar dados fora da Europa.",
    subtitle: "Servidores em Frankfurt. Encriptação end-to-end. LLMs self-hosted para qualquer texto clínico. GDPR Artigo 9 não é uma checkbox de compliance — é arquitetura desde a primeira linha de código.",
    linkText: "Ver infraestrutura",
    linkHref: "/seguranca#infraestrutura"
  },
  {
    number: "03",
    title: "Nunca vai mostrar publicidade.",
    subtitle: "Os teus pacientes não são produto. A única receita do Mensana virá de psicólogos que escolhem pagar uma subscrição. Sem adsense, sem affiliate, sem data broker. Nunca.",
    linkText: "Ver modelo de negócio",
    linkHref: "/para-psicologos#preço"
  },
  {
    number: "04",
    title: "Nunca vai interpretar clinicamente por ti.",
    subtitle: "Sumariza o que o paciente escreveu. Destaca sinais de alerta. Organiza por domínios. Mas nunca conclui, nunca formula, nunca sugere intervenção. Essa palavra continua tua.",
    linkText: "Ver o que a IA faz e não faz",
    linkHref: "/seguranca#ia"
  },
  {
    number: "05",
    title: "Nunca vai lançar sem validação clínica.",
    subtitle: "Co-construção com 10 design partners antes de qualquer linha de produção. Piloto de 6 meses com 20 pacientes antes de lançamento público. Certificação CE MDR Classe IIa antes de uso institucional.",
    linkText: "Ver roadmap regulatório",
    linkHref: "/seguranca#regulatorio"
  }
];

export default function RedLines() {
  return (
    <LazyMotion features={domAnimation} strict>
      <section className="w-full relative bg-navy overflow-hidden">
      <NoiseOverlay />
      
      <div className="relative z-10 px-6 md:px-8 py-24 md:py-32 max-w-4xl mx-auto flex flex-col items-start">
        {/* Header */}
        <div className="flex flex-col items-start gap-6 mb-20 md:mb-24 w-full">
          <m.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium bg-teal/20 text-teal-300 w-max"
          >
            Linhas vermelhas
          </m.div>
          
          <m.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-white leading-[1.2]"
          >
            Cinco coisas que o Mensana{" "}
            <span className="relative inline-block text-teal-300 italic">
              nunca
              <svg 
                className="absolute -bottom-2 left-0 w-full h-[6px] text-teal-300"
                viewBox="0 0 100 10" 
                preserveAspectRatio="none"
              >
                <m.path 
                  d="M0 5 Q 50 10 100 5" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  fill="transparent"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                />
              </svg>
            </span>
            {" "}vai fazer.
          </m.h2>

          <m.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-serif italic text-[14px] text-teal-300 mt-2"
          >
            Compromissos escritos. Datados. Irreversíveis.
          </m.p>
        </div>

        {/* Lines */}
        <div className="flex flex-col w-full">
          {redLinesData.map((line, index) => (
            <RedLineItem 
              key={line.number}
              index={index}
              {...line}
            />
          ))}
        </div>

        {/* Footer */}
        <m.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 md:mt-24 pt-10 border-t border-white/10 w-full flex justify-center"
        >
          <Link 
            href="/seguranca"
            className="group flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all duration-300"
          >
            <span className="font-sans font-medium text-sm text-white/90">Ver todos os compromissos técnicos</span>
            <span className="text-teal-300 group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
          </Link>
        </m.div>
      </div>
    </section>
    </LazyMotion>
  );
}
