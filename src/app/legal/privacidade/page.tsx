import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidade | Mensana',
  description: 'Como protegemos e tratamos os seus dados pessoais. O nosso compromisso com a privacidade radical.',
};

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-serif text-navy mb-4">Política de Privacidade</h1>
        <p className="text-gray-warm mb-12">Última atualização: 22 de Abril de 2026</p>
        
        <article className="prose prose-lg prose-teal max-w-none text-navy">
          <div className="bg-cream-100 p-6 rounded-2xl mb-12 border border-border">
            <h2 className="text-xl font-serif mt-0 mb-4 text-navy">Índice</h2>
            <ul className="list-none pl-0 space-y-2 mt-0">
              <li><a href="#1-compromisso-zero" className="text-teal no-underline hover:underline">1. Compromisso Zero Data Retention</a></li>
              <li><a href="#2-dados-recolhidos" className="text-teal no-underline hover:underline">2. Que dados recolhemos</a></li>
              <li><a href="#3-bases-legais" className="text-teal no-underline hover:underline">3. Bases Legais para o Tratamento</a></li>
              <li><a href="#4-prazos-retencao" className="text-teal no-underline hover:underline">4. Prazos de Retenção</a></li>
              <li><a href="#5-tabela-obrigacoes" className="text-teal no-underline hover:underline">5. As Nossas Obrigações como Subcontratante</a></li>
              <li><a href="#6-direitos" className="text-teal no-underline hover:underline">6. Os Seus Direitos</a></li>
            </ul>
          </div>

          <h2 id="1-compromisso-zero">1. Compromisso Zero Data Retention</h2>
          <p>
            O Mensana foi desenhado desde o primeiro dia com um princípio inegociável: <strong>não guardamos os áudios dos seus pacientes</strong>. Todo o processamento de voz para texto é realizado em memória volátil. Assim que o resumo clínico é gerado, o áudio original é permanentemente eliminado dos nossos servidores e dos servidores dos nossos parceiros de Inteligência Artificial.
          </p>

          <h2 id="2-dados-recolhidos">2. Que dados recolhemos</h2>
          <p>Dividimos os dados em duas categorias rigorosas:</p>
          <ul>
            <li><strong>Dados do Profissional (Responsável pelo Tratamento):</strong> Nome, email, cédula profissional e dados de faturação.</li>
            <li><strong>Dados Clínicos (Titulares dos Dados / Pacientes):</strong> Resumos textuais gerados, notas clínicas e informações demográficas básicas introduzidas na plataforma.</li>
          </ul>

          <h2 id="3-bases-legais">3. Bases Legais para o Tratamento (RGPD)</h2>
          <p>
            O tratamento dos dados do profissional baseia-se no <strong>Contrato de Prestação de Serviços</strong> e no nosso <strong>Interesse Legítimo</strong> em garantir a segurança e melhoria da plataforma.
          </p>
          <p>
            O tratamento de dados clínicos (Artigo 9º do RGPD) é realizado exclusivamente sob a instrução documentada do Profissional (atuando como Responsável pelo Tratamento), que deve garantir a obtenção do <strong>Consentimento Explícito</strong> do paciente antes de utilizar o Mensana durante a sessão.
          </p>

          <h2 id="4-prazos-retencao">4. Prazos de Retenção</h2>
          <ul>
            <li><strong>Ficheiros de Áudio:</strong> 0 (zero) segundos após processamento.</li>
            <li><strong>Notas Clínicas:</strong> Retidas durante a vigência do contrato. Após cancelamento, os dados são mantidos por 30 dias (período de carência para exportação) e depois permanentemente eliminados.</li>
            <li><strong>Logs de Auditoria:</strong> Mantidos por 12 meses por razões de segurança.</li>
          </ul>

          <h2 id="5-tabela-obrigacoes">5. As Nossas Obrigações como Subcontratante (Data Processor)</h2>
          <div className="not-prose my-8">
            <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-cream-100 text-navy border-b border-border">
                  <tr>
                    <th className="py-3 px-4 font-medium">Obrigação RGPD</th>
                    <th className="py-3 px-4 font-medium">Como o Mensana cumpre</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="py-3 px-4 font-medium text-navy">Segurança (Art. 32º)</td>
                    <td className="py-3 px-4 text-gray-warm">Encriptação AES-256 (in-rest) e TLS 1.3 (in-transit). Infraestrutura isolada (RLS).</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-navy">Localização de Dados</td>
                    <td className="py-3 px-4 text-gray-warm">Servidores 100% no Espaço Económico Europeu (Frankfurt e Londres).</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-navy">Notificação de Quebra</td>
                    <td className="py-3 px-4 text-gray-warm">Compromisso de notificação do Responsável no prazo máximo de 72 horas após conhecimento.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-navy">Subcontratantes Posteriores</td>
                    <td className="py-3 px-4 text-gray-warm">Apenas fornecedores auditados com Data Processing Agreements rigorosos e políticas Zero Data Retention (ex: APIs de IA).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <h2 id="6-direitos">6. Os Seus Direitos e DPO</h2>
          <p>
            Como titular dos dados (profissional), tem o direito ao acesso, retificação, apagamento ("direito ao esquecimento") e portabilidade dos seus dados. Para o exercício destes direitos ou qualquer dúvida sobre privacidade, contacte o nosso Encarregado da Proteção de Dados (DPO) através do email: <strong>dpo@mensana.pt</strong>.
          </p>
        </article>
      </div>
    </div>
  );
}
