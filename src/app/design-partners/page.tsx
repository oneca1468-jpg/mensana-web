import { Metadata } from 'next';
import DesignPartnerForm from '@/components/sections/DesignPartnerForm';
import { ArrowRight, Sparkles, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Design Partners | Mensana',
  description: 'Junte-se a nós como Design Partner e molde o futuro da gestão clínica em saúde mental.',
};

export default function DesignPartnersPage() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal/10 text-teal text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Apenas 30 vagas disponíveis</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-navy mb-6">
            Ajude-nos a construir o que a sua clínica realmente precisa.
          </h1>
          <p className="text-lg text-gray-warm">
            O programa de Design Partners é uma oportunidade de influenciar o desenvolvimento do Mensana, garantindo que resolvemos os seus desafios reais.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-10">
            <div className="bg-cream-100 p-8 rounded-3xl border border-border">
              <h3 className="text-2xl font-serif text-navy mb-6">O que ganha?</h3>
              <ul className="space-y-4">
                {[
                  'Acesso gratuito à plataforma durante o período Beta e os 6 meses seguintes.',
                  'Acesso direto à equipa fundadora para influenciar as funcionalidades.',
                  'Suporte prioritário e onboarding personalizado.',
                  'Acesso a funcionalidades experimentais antes do lançamento público.'
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-navy">
                    <ArrowRight className="w-5 h-5 text-teal flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-serif text-navy mb-6 flex items-center gap-3">
                <Users className="w-6 h-6 text-teal" /> O que procuramos?
              </h3>
              <p className="text-gray-warm leading-relaxed mb-4">
                Procuramos psicólogos clínicos com prática ativa (mínimo 10 pacientes por semana) que estejam frustrados com o tempo perdido em anotações manuais.
              </p>
              <p className="text-gray-warm leading-relaxed">
                Precisamos de parceiros críticos, disponíveis para nos dar feedback honesto de 15 em 15 dias, e que estejam dispostos a testar soluções ainda em fase de desenvolvimento.
              </p>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <DesignPartnerForm />
          </div>

        </div>
      </div>
    </div>
  );
}
