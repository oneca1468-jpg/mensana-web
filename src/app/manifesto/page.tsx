import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Manifesto | Mensana',
  description: 'A nossa visão e compromisso para com a saúde mental em Portugal.',
};

export default function ManifestoPage() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-serif text-navy mb-8">Manifesto</h1>
        
        <article className="prose prose-lg prose-teal max-w-none text-navy">
          <p className="lead text-xl text-gray-warm mb-8">
            A tecnologia não deve substituir a relação terapêutica. Deve protegê-la.
          </p>

          <p>
            O tempo de um psicólogo é demasiado valioso para ser gasto em transcrições e organização de papéis. Acreditamos que a fadiga administrativa é um dos maiores obstáculos à qualidade dos cuidados de saúde mental hoje em dia.
          </p>

          <h3>O Problema</h3>
          <p>
            A grande maioria das soluções de software para saúde mental foram desenhadas para clínicas e hospitais, focando-se na gestão e na faturação, e negligenciando o fluxo de trabalho clínico real de um psicólogo individual. O resultado é o "Buraco Escuro do Papel": horas perdidas, notas atrasadas e perda de nuances cruciais.
          </p>

          <h3>A Nossa Solução</h3>
          <p>
            Construímos o Mensana para ser o co-piloto clínico que sempre quisemos ter. Uma ferramenta invisível durante a sessão, que trabalha em background para garantir que, quando o paciente sai pela porta, o trabalho administrativo está concluído.
          </p>

          <h3>O Nosso Compromisso</h3>
          <ul>
            <li><strong>Privacidade Absoluta:</strong> Zero retenção de áudio. É um princípio inegociável.</li>
            <li><strong>Foco Local:</strong> Modelos de IA otimizados especificamente para o português de Portugal e para o contexto clínico nacional.</li>
            <li><strong>Transparência:</strong> Construímos em público, lado a lado com os profissionais que usam a nossa ferramenta.</li>
          </ul>

          <div className="mt-12 p-8 bg-cream-100 rounded-2xl border border-border">
            <h4 className="text-xl font-serif text-navy mb-4 mt-0">Junte-se à revolução</h4>
            <p className="text-gray-warm mb-6">
              Estamos ativamente à procura de parceiros clínicos para moldar o futuro do Mensana.
            </p>
            <Link href="/design-partners" className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-white rounded-full font-medium hover:bg-teal transition-colors">
              Programa Design Partners <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
