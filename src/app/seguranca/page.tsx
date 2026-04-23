import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Segurança e Privacidade | Mensana',
  description: 'Como protegemos os dados dos seus pacientes. A privacidade não é uma feature, é a nossa fundação.',
};

export default function SegurancaPage() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-serif text-navy mb-8">Segurança e Privacidade</h1>
        
        <article className="prose prose-lg prose-teal max-w-none text-navy">
          <p className="lead text-xl text-gray-warm mb-8">
            Trabalhamos com dados clínicos hipersensíveis. A nossa abordagem à segurança é desenhada assumindo que um incidente não é uma possibilidade, mas uma inevitabilidade que deve ser mitigada arquiteturalmente.
          </p>

          <h3>1. Zero Retenção de Áudio</h3>
          <p>
            O Mensana <strong>não guarda os ficheiros de áudio</strong> das sessões. O áudio é processado em memória volátil, transcrito, e imediatamente destruído. Os nossos provedores de IA têm certificação de Zero Data Retention, o que significa que os seus áudios e transcrições nunca são usados para treinar modelos.
          </p>

          <h3>2. Encriptação Total</h3>
          <p>
            Todos os dados estão encriptados tanto em trânsito (TLS 1.3) como em repouso (AES-256). Utilizamos isolamento ao nível da base de dados (Row-Level Security no Supabase) para garantir que um psicólogo nunca pode aceder aos dados de outro.
          </p>

          <h3>3. Alojamento na Europa</h3>
          <p>
            Toda a nossa infraestrutura, desde a base de dados aos modelos de inteligência artificial, corre em servidores localizados exclusivamente no Espaço Económico Europeu (Frankfurt e Londres), garantindo total conformidade com o RGPD.
          </p>

          <h3>4. Conformidade RGPD e DPA</h3>
          <p>
            Fornecemos um Acordo de Processamento de Dados (DPA) padrão a todos os profissionais. O Mensana atua apenas como subcontratante (Data Processor) – você continua a ser o único responsável pelo tratamento (Data Controller) dos dados clínicos.
          </p>

          <h3>Compromissos Futuros</h3>
          <div className="not-prose">
            <div className="bg-cream-100 rounded-2xl border border-border overflow-hidden mt-8">
              <table className="w-full text-left">
                <thead className="bg-navy text-white">
                  <tr>
                    <th className="py-4 px-6 font-medium">Iniciativa</th>
                    <th className="py-4 px-6 font-medium text-right">Data Alvo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="py-4 px-6 text-navy">Auditoria de Segurança Externa</td>
                    <td className="py-4 px-6 text-gray-warm text-right">Novembro 2026</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 text-navy">Certificação ISO 27001</td>
                    <td className="py-4 px-6 text-gray-warm text-right">Em curso</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 text-navy">Certificação CE MDR Classe IIa</td>
                    <td className="py-4 px-6 text-gray-warm text-right">Mês 24</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
