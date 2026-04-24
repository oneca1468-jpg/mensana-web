"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { HowItWorksTimeline } from "./how-it-works-timeline";
import { HowItWorksCard, CardContent } from "./how-it-works-card";
import { Mic, Edit3, MessageSquare, AlertCircle, RefreshCcw, Download, Trash2, CalendarDays, BarChart2 } from "lucide-react";

const cardsContent: CardContent[] = [
  {
    id: "card-1",
    number: "01",
    title: "Registo entre sessões",
    claim: "O paciente regista o que vive — em vez de tentar recordar duas semanas depois.",
    patientMock: (
      <div className="border border-stone-200 rounded-lg p-4 bg-[#fcfdfd] flex flex-col gap-3">
        <p className="text-sm font-medium text-navy">Como foi o teu dia?</p>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3 p-2 bg-white border border-stone-100 rounded-md shadow-sm">
            <div className="w-8 h-8 rounded-full bg-accent text-teal flex items-center justify-center shrink-0">
              <Mic className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-warm">Voz (livre)</span>
          </div>
          <div className="flex items-center gap-3 p-2 bg-white border border-stone-100 rounded-md shadow-sm">
            <div className="w-8 h-8 rounded-full bg-accent text-teal flex items-center justify-center shrink-0">
              <MessageSquare className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-warm">Prompts guiados</span>
          </div>
          <div className="flex items-center gap-3 p-2 bg-white border border-stone-100 rounded-md shadow-sm">
            <div className="w-8 h-8 rounded-full bg-accent text-teal flex items-center justify-center shrink-0">
              <Edit3 className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-warm">Escrever livre</span>
          </div>
        </div>
        <p className="text-[10px] text-gray-400 mt-1 text-center">Tempo estimado: 30 segundos.</p>
      </div>
    ),
    psychologistMock: (
      <div className="border border-stone-200 rounded-lg p-4 bg-white flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-stone-100 pb-2">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-navy text-white flex items-center justify-center text-[10px] font-bold">JD</div>
            <span className="text-xs font-medium text-navy">João D.</span>
          </div>
          <span className="text-[10px] text-gray-400">Hoje, 18:30</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-gray-warm uppercase font-semibold">Formato</span>
            <div className="flex items-center gap-1">
              <Mic className="w-3 h-3 text-teal" />
              <span className="text-xs">Voz (1m 12s)</span>
            </div>
          </div>
          <div className="flex flex-col gap-1 items-end">
            <span className="text-[10px] text-gray-warm uppercase font-semibold">Humor</span>
            <div className="flex items-center text-teal text-xs">
              ●●●<span className="text-stone-300">○○</span>
            </div>
          </div>
        </div>
      </div>
    ),
    details: [
      "Três formatos — paciente escolhe por dia",
      "Sem gamificação, sem notificações manipulativas",
      "Máximo 2 minutos por registo"
    ],
    reference: "Princípio de low-friction ecological momentary assessment (Shiffman, 2008).",
    highlight: false,
  },
  {
    id: "card-2",
    number: "02",
    title: "Síntese clinicamente útil",
    claim: "Chegas à sessão com 90 segundos de leitura — não com 10 minutos de recapitulação.",
    patientMock: (
      <div className="border border-stone-200 rounded-lg p-4 bg-white flex flex-col gap-3">
        <div className="flex items-center gap-2 text-navy mb-1">
          <CalendarDays className="w-4 h-4" />
          <span className="text-sm font-medium">Síntese (14 dias)</span>
        </div>
        <div className="space-y-2">
          <div className="p-2 bg-stone-50 rounded border border-stone-100">
            <span className="text-[10px] font-semibold text-gray-warm uppercase block mb-1">Humor & Sono</span>
            <p className="text-xs text-gray-warm">Melhoria geral, mas picos de ansiedade à noite.</p>
          </div>
          <div className="p-2 bg-stone-50 rounded border border-stone-100">
            <span className="text-[10px] font-semibold text-gray-warm uppercase block mb-1">Eventos & Relações</span>
            <p className="text-xs text-gray-warm">Conflito resolvido no trabalho. Foco no fim de semana.</p>
          </div>
        </div>
      </div>
    ),
    psychologistMock: (
      <div className="border border-stone-200 rounded-lg p-4 bg-white flex flex-col gap-3">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2 text-navy">
            <BarChart2 className="w-4 h-4" />
            <span className="text-sm font-medium">Dashboard Contextual</span>
          </div>
          <span className="text-[10px] bg-red-50 text-danger px-2 py-0.5 rounded font-medium border border-red-100">1 Alerta</span>
        </div>
        <div className="space-y-2">
          <div className="flex gap-2">
            <div className="w-1 bg-teal rounded-full"></div>
            <div className="flex-1 p-2 bg-stone-50 rounded border border-stone-100">
              <p className="text-xs text-gray-warm">Tendência estável nos últimos 14 dias.</p>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="w-1 bg-danger rounded-full"></div>
            <div className="flex-1 p-2 bg-red-50 rounded border border-red-100">
              <span className="text-[10px] font-semibold text-danger uppercase block mb-0.5">Sinal de Alerta</span>
              <p className="text-xs text-danger">Menção recorrente a insónia terminal.</p>
            </div>
          </div>
        </div>
      </div>
    ),
    details: [
      "Estruturada por domínios clínicos standard",
      "Cada inferência clicável — vê a frase original do paciente",
      "Sem diagnóstico, sem interpretação, sem conselho"
    ],
    reference: "Measurement-based care (MBC) — Lambert 2010, Miller 2015, APA guidelines.",
    highlight: true,
  },
  {
    id: "card-3",
    number: "03",
    title: "Transparência radical",
    claim: "O paciente vê exatamente o que o psicólogo vê. Nada é opaco.",
    patientMock: (
      <div className="border border-stone-200 rounded-lg p-4 bg-white flex flex-col gap-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-navy/5 backdrop-blur-[1px] flex items-center justify-center p-4 z-10">
          <div className="bg-white border border-stone-200 shadow-md rounded-lg p-3 w-full max-w-[200px]">
            <p className="text-xs font-semibold text-navy mb-1">Corrigir esta interpretação?</p>
            <p className="text-[10px] text-gray-warm mb-3">Tu és dono dos teus dados. Podes editar ou apagar o que não reflete a realidade.</p>
            <div className="flex gap-2">
              <button className="flex-1 bg-stone-100 hover:bg-stone-200 text-gray-warm text-[10px] py-1 rounded transition-colors">Cancelar</button>
              <button className="flex-1 bg-navy hover:bg-navy/90 text-white text-[10px] py-1 rounded transition-colors">Corrigir</button>
            </div>
          </div>
        </div>
        <div className="opacity-40 pointer-events-none space-y-2">
          <div className="h-4 w-3/4 bg-stone-100 rounded"></div>
          <div className="h-10 w-full bg-stone-50 rounded"></div>
          <div className="h-10 w-full bg-stone-50 rounded"></div>
        </div>
      </div>
    ),
    psychologistMock: (
      <div className="border border-stone-200 rounded-lg p-4 bg-white flex flex-col gap-3">
        <div className="p-3 border border-teal/20 bg-accent/20 rounded-lg relative">
          <div className="absolute -top-2.5 -right-2 bg-white px-1.5 py-0.5 rounded border border-stone-200 shadow-sm flex items-center gap-1">
            <RefreshCcw className="w-3 h-3 text-teal" />
            <span className="text-[9px] font-medium text-navy">Paciente corrigiu</span>
          </div>
          <p className="text-xs text-gray-warm italic line-through mb-1 opacity-60">"Ansiedade elevada constante..."</p>
          <p className="text-xs text-navy font-medium">"A ansiedade só foi alta na terça-feira à noite."</p>
        </div>
        <div className="flex items-center gap-1 mt-1 text-[10px] text-teal font-medium">
          <AlertCircle className="w-3 h-3" />
          <span>Novo sinal clínico sobre autoperceção</span>
        </div>
      </div>
    ),
    details: [
      "Correção e apagamento pelo paciente a qualquer momento",
      "Exportação completa em PDF ou CSV (direito à portabilidade RGPD)",
      "Retirada de consentimento apaga tudo em 24h, sem backups defensivos"
    ],
    reference: "Aliança terapêutica digital como preditor de outcomes (Flückiger 2018).",
    highlight: false,
  }
];

export default function HowItWorks() {
  return (
    <section className="w-full bg-cream">
      <ScrollReveal className="px-6 md:px-8 py-20 md:py-24 max-w-7xl mx-auto flex flex-col items-start gap-8">
        <div className="flex flex-col gap-6 max-w-4xl">
          <div className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium bg-accent text-teal w-max">
            O que estamos a construir
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-navy leading-[1.2]">
            Três peças. Nenhuma substitui o psicólogo.{" "}
            <span className="italic text-teal">Todas devolvem tempo clínico.</span>
          </h2>
        </div>

        <HowItWorksTimeline />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-4 lg:gap-6 w-full items-stretch">
          {cardsContent.map((card, index) => {
            let colClasses = "col-span-1"; // mobile
            if (index === 0) colClasses = "md:col-span-6 lg:col-span-4"; // Card 1
            if (index === 1) colClasses = "md:col-span-6 lg:col-span-5"; // Card 2 (highlight)
            if (index === 2) colClasses = "md:col-span-12 lg:col-span-3"; // Card 3

            return (
              <div key={card.id} className={`${colClasses} h-full`}>
                 <HowItWorksCard content={card} index={index} />
              </div>
            );
          })}
        </div>

        <div className="w-full mt-12 md:mt-16 flex justify-center">
          <p className="font-serif italic text-lg text-navy text-center max-w-2xl px-4 border-l-2 border-teal pl-6">
            "Cada peça assenta em 20 anos de evidência clínica que ainda não foi operacionalizada em software sério em Portugal."
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
