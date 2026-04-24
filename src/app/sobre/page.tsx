import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { FileText, BarChart3, MessageSquare, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Quem está a construir o Mensana, porquê, e como. Infraestrutura clínica co-construída com psicólogos licenciados em Portugal.",
  openGraph: {
    title: "Sobre · Mensana",
    description: "Quem está a construir o Mensana, porquê, e como. Infraestrutura clínica co-construída com psicólogos licenciados em Portugal.",
  }
};

export default function SobrePage() {
  return (
    <div className="w-full bg-white flex flex-col items-center">
      
      {/* SECÇÃO 1 — HERO */}
      <section className="w-full bg-cream py-24 md:py-32 border-b border-stone-200">
        <ScrollReveal className="max-w-4xl mx-auto px-6 md:px-8 text-center flex flex-col items-center">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-[13px] font-medium bg-teal/10 text-teal-700 mb-8">
            Quem está por trás
          </div>
          
          <h1 className="font-serif italic text-navy text-4xl md:text-6xl tracking-tight leading-[1.1]">
            Não vamos digitalizar uma profissão sem os profissionais.
          </h1>
          
          <p className="font-sans text-[18px] md:text-[20px] text-gray-warm mt-8 max-w-2xl leading-relaxed">
            Mensana está a ser construída com psicólogos licenciados em Portugal — antes de escrever qualquer linha de código que não sirva para nada.
          </p>
        </ScrollReveal>
      </section>

      {/* SECÇÃO 2 — A PERGUNTA QUE NOS TROUXE AQUI */}
      <section className="w-full py-20 bg-white">
        <ScrollReveal className="max-w-3xl mx-auto px-6 md:px-8">
          <h2 className="font-serif italic text-navy text-3xl md:text-4xl mb-8">
            A pergunta era simples.
          </h2>

          <div className="font-sans text-[18px] text-gray-warm leading-[1.7] space-y-6">
            <p>
              Se um psicólogo tem 5 pacientes novos por mês e cada sessão começa com 10 minutos de recapitulação, isso é uma hora de trabalho clínico perdida por semana. Multiplica por 40 semanas, por 20 anos de carreira.
            </p>
            <p>
              Trabalhamos em saúde digital há o tempo suficiente para ter visto dezenas de apps de wellness lançarem com orçamentos enormes e morrerem em silêncio — porque ninguém que fosse psicólogo clínico tinha entrado na sala onde as decisões foram tomadas.
            </p>
            <p>
              Mensana começa com esta convicção simples: se não for co-construído com psicólogos licenciados, não merece existir.
            </p>
          </div>

          <blockquote className="font-serif italic text-[28px] text-navy border-l-4 border-teal-600 pl-6 my-12 leading-tight">
            "Não é um problema de tecnologia. É um problema de quem foi convidado a desenhar a tecnologia."
          </blockquote>
        </ScrollReveal>
      </section>

      {/* SECÇÃO 3 — OS CINCO PRINCÍPIOS */}
      <section className="w-full py-20 bg-white border-t border-stone-200">
        <ScrollReveal className="max-w-5xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif italic text-navy text-3xl md:text-4xl mb-4">
              Cinco princípios que escrevemos antes de escrever código.
            </h2>
            <p className="font-sans text-[18px] text-gray-warm">
              Quando uma decisão futura violar um destes, revogamos a decisão.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-x-12 lg:gap-y-16">
            
            <div className="flex flex-col gap-3">
              <span className="font-serif italic text-[48px] text-teal-600 leading-none">01</span>
              <h3 className="font-sans font-semibold text-[22px] text-navy mt-2">Psicólogos primeiro, tecnologia depois.</h3>
              <p className="font-sans text-[16px] text-gray-warm leading-[1.6]">
                Nenhuma feature entra em produção sem validação com pelo menos 3 psicólogos licenciados que usariam essa feature na prática clínica.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-serif italic text-[48px] text-teal-600 leading-none">02</span>
              <h3 className="font-sans font-semibold text-[22px] text-navy mt-2">Co-construção antes de código.</h3>
              <p className="font-sans text-[16px] text-gray-warm leading-[1.6]">
                O roadmap não sai da cabeça de engenheiros. Sai de conversas, de wireframes feitos à mão, de sessões de observação em consultório (com consentimento explícito dos pacientes).
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-serif italic text-[48px] text-teal-600 leading-none">03</span>
              <h3 className="font-sans font-semibold text-[22px] text-navy mt-2">Transparência radical.</h3>
              <p className="font-sans text-[16px] text-gray-warm leading-[1.6]">
                O paciente vê o que o psicólogo vê. O utilizador vê como a decisão foi tomada. A público vê o progresso, os compromissos e as falhas.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-serif italic text-[48px] text-teal-600 leading-none">04</span>
              <h3 className="font-sans font-semibold text-[22px] text-navy mt-2">Devagar, porque é saúde.</h3>
              <p className="font-sans text-[16px] text-gray-warm leading-[1.6]">
                Uma app de produtividade pode lançar em duas semanas. Uma infraestrutura clínica não. Não competimos em velocidade — competimos em rigor.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-2">
              <span className="font-serif italic text-[48px] text-teal-600 leading-none">05</span>
              <h3 className="font-sans font-semibold text-[22px] text-navy mt-2">Respeito pelo trabalho clínico.</h3>
              <p className="font-sans text-[16px] text-gray-warm leading-[1.6] max-w-xl">
                A tecnologia nunca substitui o psicólogo. Nunca interpreta. Nunca diagnostica. A relação terapêutica é o centro — tudo o resto é andaime.
              </p>
            </div>

          </div>
        </ScrollReveal>
      </section>

      {/* SECÇÃO 4 — O FUNDADOR */}
      <section id="fundamento" className="w-full bg-cream py-20 border-t border-stone-200">
        <ScrollReveal className="max-w-4xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
            
            <div className="md:col-span-4 w-full aspect-[3/4] relative rounded-lg shadow-sm border border-stone-200 overflow-hidden">
              <Image 
                src="/team/founder.jpg" 
                alt="Eduardo Pereira, fundador da Mensana" 
                fill
                className="object-cover"
              />
            </div>

            <div className="md:col-span-8 flex flex-col">
              <div className="inline-flex items-center rounded-full px-3 py-1 text-[13px] font-medium bg-teal/10 text-teal-700 w-max mb-6">
                Fundador
              </div>

              <h2 className="font-serif italic text-navy text-3xl md:text-4xl">
                Eduardo Pereira
              </h2>
              
              <span className="font-sans text-[14px] text-gray-warm italic mt-2">
                Fundador e responsável por tudo o que escreves e lês aqui.
              </span>

              <div className="font-sans text-[16px] text-gray-warm leading-relaxed mt-8 space-y-4">
                {/* 
                  // TODO: Eduardo, substituir o placeholder da bio pelo texto real.
                  // Secções recomendadas:
                  // 1. Background académico/profissional curto
                  // 2. Experiência prévia relevante
                  // 3. Insight específico que levou à Mensana 
                */}
                <p>
                  [PLACEHOLDER — Nasci e cresci em cidade. Estudei área na universidade. Antes da Mensana, trabalhei em contexto onde percebi que insight.]
                </p>
                <p>
                  O que me trouxe aqui não foi ambição empresarial. Foi ter passado tempo suficiente com psicólogos clínicos para perceber que a ferramenta de que precisam ainda não existe — e que a única forma honesta de a construir é fazê-lo com eles, não para eles.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 mt-10 font-sans text-[14px] text-gray-warm">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-teal-600" />
                  <span>Porto · Portugal</span>
                </div>
                <a 
                  href="https://www.linkedin.com/in/eduardo-mensana/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-teal-600 hover:text-teal-700 hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-sm"
                >
                  LinkedIn →
                </a>
                <a 
                  href="mailto:eduardo@mensana.pt" 
                  className="text-teal-600 hover:text-teal-700 hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-sm"
                >
                  eduardo@mensana.pt
                </a>
              </div>
            </div>

          </div>
        </ScrollReveal>
      </section>

      {/* SECÇÃO 5 — COMO TRABALHAMOS EM PÚBLICO */}
      <section className="w-full bg-white py-20 border-t border-stone-200">
        <ScrollReveal className="max-w-4xl mx-auto px-6 md:px-8">
          <div className="mb-12 max-w-2xl">
            <h2 className="font-serif italic text-navy text-3xl md:text-4xl mb-6 leading-tight">
              Se for para construir em público, que seja mesmo em público.
            </h2>
            <p className="font-sans text-[18px] text-gray-warm leading-relaxed">
              Trabalhar em público não é marketing. É disciplina. Obrigamo-nos a documentar o que fazemos, como pensamos, e o que falhámos — porque isso é o único contrapeso ao viés natural de quem quer que o projeto dê certo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-cream rounded-lg p-6 border border-stone-200 flex flex-col h-full">
              <FileText className="w-6 h-6 text-teal-600 mb-4" />
              <h3 className="font-sans font-semibold text-navy text-[18px] mb-2">Build log semanal</h3>
              <p className="font-sans text-[14px] text-gray-warm leading-relaxed mb-6 flex-grow">
                Todas as semanas, o que fizemos, o que falhámos, o que aprendemos. Enviado por newsletter e arquivado público.
              </p>
              <Link 
                href="/#newsletter" 
                className="font-sans text-[14px] font-medium text-teal-600 hover:text-teal-700 hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-sm w-fit"
              >
                Subscrever →
              </Link>
            </div>

            <div className="bg-cream rounded-lg p-6 border border-stone-200 flex flex-col h-full">
              <BarChart3 className="w-6 h-6 text-teal-600 mb-4" />
              <h3 className="font-sans font-semibold text-navy text-[18px] mb-2">Métricas públicas</h3>
              <p className="font-sans text-[14px] text-gray-warm leading-relaxed mb-6 flex-grow">
                Número de psicólogos em conversa. Número de design partners ativos. Linhas de código. Datas honestas. Atualizado na homepage.
              </p>
              <Link 
                href="/#estado-atual" 
                className="font-sans text-[14px] font-medium text-teal-600 hover:text-teal-700 hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-sm w-fit"
              >
                Ver painel →
              </Link>
            </div>

            <div className="bg-cream rounded-lg p-6 border border-stone-200 flex flex-col h-full">
              <MessageSquare className="w-6 h-6 text-teal-600 mb-4" />
              <h3 className="font-sans font-semibold text-navy text-[18px] mb-2">Decisões documentadas</h3>
              <p className="font-sans text-[14px] text-gray-warm leading-relaxed mb-6 flex-grow">
                Cada decisão arquitetónica importante escrita antes de ser executada. RFCs públicas no GitHub (a partir do Q3 2026).
              </p>
              <Link 
                href="#" 
                className="font-sans text-[14px] font-medium text-teal-600 hover:text-teal-700 hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-sm w-fit"
              >
                Arquivo de decisões →
              </Link>
            </div>

          </div>
        </ScrollReveal>
      </section>

      {/* SECÇÃO 6 — CTA FINAL */}
      <section className="w-full bg-navy text-white py-20">
        <ScrollReveal className="max-w-3xl mx-auto px-6 md:px-8 text-center flex flex-col items-center">
          <h2 className="font-serif italic text-white text-3xl md:text-4xl leading-tight">
            Se és psicólogo/a, queres conversar.
          </h2>
          
          <p className="font-sans text-[18px] text-white/70 mt-4 mb-10">
            30 minutos. Sem pitch. Uma conversa sobre o teu consultório e o que te faltaria.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link 
              href="/#contacto" 
              className="inline-flex items-center justify-center bg-teal-600 hover:bg-teal-700 text-white font-sans font-medium text-[16px] h-12 px-8 rounded-md transition-colors w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              Agendar conversa
            </Link>
            
            <a 
              href="https://www.linkedin.com/in/eduardo-mensana/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-white/20 text-white hover:bg-white/10 font-sans font-medium text-[16px] h-12 px-8 rounded-md transition-colors w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              LinkedIn do Eduardo
            </a>
          </div>
        </ScrollReveal>
      </section>

    </div>
  );
}
