import { Metadata } from 'next';
import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ArrowRight, Brain, Clock, Shield, Sparkles, FileText, CheckCircle2, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Para Psicólogos | Mensana',
  description: 'Descubra como o Mensana transforma a sua prática clínica, libertando o seu tempo e energia mental.',
};

export default function ParaPsicologosPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* 1. Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal/10 text-teal text-sm font-medium mb-8">
          <Sparkles className="w-4 h-4" />
          <span>Feito por e para Psicólogos Clínicos</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-serif text-navy mb-8 max-w-4xl mx-auto leading-tight">
          Passe mais tempo com os seus pacientes. <span className="text-teal">Menos tempo com o papel.</span>
        </h1>
        <p className="text-xl text-gray-warm mb-12 max-w-2xl mx-auto leading-relaxed">
          O Mensana é o seu co-piloto clínico invisível. Grave as suas sessões e receba notas estruturadas, seguras e prontas a arquivar em segundos.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/design-partners" className="w-full sm:w-auto px-8 py-4 bg-navy text-white rounded-full font-medium hover:bg-teal transition-colors flex items-center justify-center gap-2 shadow-lg shadow-navy/10">
            Acesso Antecipado <ArrowRight className="w-5 h-5" />
          </Link>
          <a href="#demo" className="w-full sm:w-auto px-8 py-4 bg-white text-navy border border-border rounded-full font-medium hover:bg-cream-100 transition-colors flex items-center justify-center">
            Ver como funciona
          </a>
        </div>
      </section>

      {/* 2. O Problema (O Buraco Escuro do Papel) */}
      <section className="py-20 bg-cream-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-serif text-navy leading-tight">
                A fadiga administrativa é real. E está a prejudicar a sua prática.
              </h2>
              <p className="text-lg text-gray-warm">
                Até 30% do tempo de um psicólogo é gasto a rever notas, transcrever áudios e organizar ficheiros. Isto não é apenas perda de tempo; é perda de energia emocional que devia ser dedicada ao que realmente importa: a terapia.
              </p>
              <ul className="space-y-4 pt-4">
                {[
                  'Sessões consecutivas sem tempo para registos',
                  'Fins de semana passados a recuperar trabalho administrativo',
                  'Perda de nuances cruciais entre a sessão e a escrita'
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-navy">
                    <div className="w-6 h-6 rounded-full bg-danger/10 text-danger flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">!</span>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-navy to-teal rounded-3xl transform rotate-3 opacity-10"></div>
              <div className="bg-white p-8 rounded-3xl shadow-xl relative border border-border">
                <div className="space-y-4 blur-[2px] opacity-60">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center flex-col text-center p-6">
                  <Clock className="w-12 h-12 text-navy mb-4 opacity-50" />
                  <p className="text-navy font-serif text-xl">O Buraco Escuro do Papel</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. A Solução (Antes / Depois) */}
      <section id="demo" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-navy mb-4">A Diferença Mensana</h2>
          <p className="text-xl text-gray-warm">De 20 minutos por nota para 30 segundos.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 relative">
          {/* Decorative vs line */}
          <div className="hidden md:flex absolute left-1/2 top-0 bottom-0 -translate-x-1/2 items-center justify-center">
            <div className="w-px h-full bg-border"></div>
            <div className="absolute bg-white px-4 py-2 rounded-full border border-border text-sm font-bold text-gray-warm">VS</div>
          </div>

          <div className="bg-cream-100 p-8 rounded-3xl border border-border/50 space-y-6">
            <h3 className="text-xl font-medium text-navy text-center mb-8">Fluxo Tradicional</h3>
            <div className="space-y-6">
              {[
                { time: '45 min', text: 'Sessão clínica com anotações manuais' },
                { time: '5 min', text: 'Tentar decifrar caligrafia e rascunhos' },
                { time: '15 min', text: 'Estruturar e redigir a nota clínica no computador' },
              ].map((step, i) => (
                <div key={i} className="flex gap-4 items-start opacity-70">
                  <div className="w-16 flex-shrink-0 text-sm font-mono text-gray-warm pt-1">{step.time}</div>
                  <div className="flex-1 bg-white p-4 rounded-xl border border-border text-sm text-navy">{step.text}</div>
                </div>
              ))}
              <div className="pt-6 border-t border-border mt-6 text-center">
                <p className="text-danger font-medium">Tempo perdido: 20+ min/sessão</p>
              </div>
            </div>
          </div>

          <div className="bg-navy p-8 rounded-3xl shadow-xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Sparkles className="w-32 h-32 text-teal" />
            </div>
            <h3 className="text-xl font-medium text-white text-center mb-8 relative z-10">Com Mensana</h3>
            <div className="space-y-6 relative z-10">
              {[
                { time: '45 min', text: 'Sessão com gravação em background (Zero distrações)', icon: <Brain className="w-4 h-4 text-teal" /> },
                { time: '15 seg', text: 'Processamento automático por IA', icon: <Zap className="w-4 h-4 text-accent" /> },
                { time: '15 seg', text: 'Revisão final de nota estruturada e pronta', icon: <CheckCircle2 className="w-4 h-4 text-success" /> },
              ].map((step, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-16 flex-shrink-0 text-sm font-mono text-accent pt-1">{step.time}</div>
                  <div className="flex-1 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10 text-sm text-white flex items-center gap-3">
                    {step.icon}
                    {step.text}
                  </div>
                </div>
              ))}
              <div className="pt-6 border-t border-white/20 mt-6 text-center">
                <p className="text-teal font-medium">Tempo gasto: 30 segundos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Funcionalidades Core */}
      <section className="py-24 bg-cream-100 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-navy mb-4">Mais do que transcrição.</h2>
            <p className="text-xl text-gray-warm">Uma ferramenta que entende o contexto clínico.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <FileText className="w-6 h-6 text-teal" />,
                title: 'Estruturação Automática',
                desc: 'O Mensana não gera apenas um bloco de texto. Organiza a informação por queixas principais, intervenções, estado mental e plano para a próxima sessão.'
              },
              {
                icon: <Shield className="w-6 h-6 text-teal" />,
                title: 'Zero Retenção de Dados',
                desc: 'A nossa infraestrutura destrói o áudio original imediatamente após o processamento. A privacidade não é uma feature, é o alicerce.'
              },
              {
                icon: <Brain className="w-6 h-6 text-teal" />,
                title: 'Adaptação ao seu estilo',
                desc: 'Personalize o formato de saída (SOAP, DAP, ou texto livre). A IA adapta-se à sua forma de escrever e não o contrário.'
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-border hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-teal/10 rounded-xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-medium text-navy mb-3">{feature.title}</h3>
                <p className="text-gray-warm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="py-24 max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-navy mb-4">Perguntas Frequentes</h2>
          <p className="text-xl text-gray-warm">Tudo o que precisa de saber sobre o Mensana.</p>
        </div>

        <Accordion className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-left text-lg text-navy font-medium">É seguro gravar as sessões dos meus pacientes?</AccordionTrigger>
            <AccordionContent className="text-gray-warm leading-relaxed text-base">
              Sim. Desde que obtenha o consentimento informado do paciente (tal como dita o código deontológico), a plataforma encarrega-se do resto. Nós não retemos o ficheiro de áudio. É processado em memória volátil e imediatamente destruído. Trabalhamos exclusivamente com APIs com certificação de Zero Data Retention.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-2">
            <AccordionTrigger className="text-left text-lg text-navy font-medium">O Mensana compreende Português de Portugal?</AccordionTrigger>
            <AccordionContent className="text-gray-warm leading-relaxed text-base">
              Absolutamente. Ao contrário de outras ferramentas generalistas, o nosso modelo está otimizado para o sotaque, gramática e, mais importante, para o vocabulário clínico específico de Portugal.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-3">
            <AccordionTrigger className="text-left text-lg text-navy font-medium">O que é o programa de Design Partners?</AccordionTrigger>
            <AccordionContent className="text-gray-warm leading-relaxed text-base">
              É um grupo exclusivo de 30 psicólogos que terão acesso antecipado e gratuito à plataforma. Em troca, pedimos feedback regular para moldar o desenvolvimento do produto. Estes parceiros ajudar-nos-ão a garantir que o Mensana resolve problemas reais da prática clínica.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-4">
            <AccordionTrigger className="text-left text-lg text-navy font-medium">Posso usar o Mensana na minha clínica atual?</AccordionTrigger>
            <AccordionContent className="text-gray-warm leading-relaxed text-base">
              Sim. O Mensana funciona de forma independente (via web ou telemóvel). As notas geradas podem ser facilmente copiadas para o software de gestão clínica (EHR) que já utiliza.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* 6. Bottom CTA */}
      <section className="py-24 bg-navy px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-serif text-white">Pronto para transformar a sua prática?</h2>
          <p className="text-xl text-teal-300 max-w-2xl mx-auto">
            Junte-se à nossa lista de Design Partners. As vagas são limitadas a 30 profissionais nesta fase inicial.
          </p>
          <div className="pt-8">
            <Link href="/design-partners" className="inline-flex items-center gap-2 px-8 py-4 bg-teal text-white rounded-full font-medium hover:bg-teal-300 hover:text-navy transition-colors shadow-xl">
              Candidatar a Design Partner <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
