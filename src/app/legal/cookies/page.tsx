import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Cookies | Mensana',
  description: 'A nossa política radical sobre rastreamento: usamos apenas cookies estritamente necessários.',
};

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-serif text-navy mb-4">Política de Cookies</h1>
        <p className="text-gray-warm mb-12">Última atualização: 22 de Abril de 2026</p>
        
        <article className="prose prose-lg prose-teal max-w-none text-navy">
          <div className="bg-cream-100 p-6 rounded-2xl mb-12 border border-border">
            <h2 className="text-xl font-serif mt-0 mb-4 text-navy">A Nossa Promessa</h2>
            <p className="mb-0 mt-0">
              Não verá um banner irritante de consentimento de cookies no Mensana, por uma razão muito simples: <strong>não usamos cookies de rastreamento.</strong>
            </p>
          </div>

          <h2>1. O que são cookies?</h2>
          <p>
            Cookies são pequenos ficheiros de texto armazenados no seu computador ou dispositivo móvel quando visita um website. Eles são amplamente utilizados para fazer os websites funcionarem, ou funcionarem de forma mais eficiente, bem como para fornecer informações aos proprietários do site.
          </p>

          <h2>2. Como usamos os cookies</h2>
          <p>No Mensana, praticamos o que chamamos de <em>Higiene Digital Extrema</em>. A nossa utilização de cookies limita-se exclusivamente àquilo que é estritamente e tecnicamente necessário para a plataforma funcionar.</p>

          <h3>Cookies Estritamente Necessários (Funcionais)</h3>
          <p>Estes cookies são essenciais para que possa navegar no website e utilizar as suas funcionalidades. Sem eles, serviços como manter o seu login seguro ou preencher formulários não podem ser prestados.</p>
          
          <div className="not-prose my-6">
            <div className="bg-white rounded-xl border border-border overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-cream-100 text-navy border-b border-border">
                  <tr>
                    <th className="py-3 px-4 font-medium">Nome</th>
                    <th className="py-3 px-4 font-medium">Propósito</th>
                    <th className="py-3 px-4 font-medium">Duração</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">sb-*</td>
                    <td className="py-3 px-4 text-gray-warm">Gestão de Sessão (Supabase Auth)</td>
                    <td className="py-3 px-4 text-gray-warm">Sessão</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-xs">__Host-*</td>
                    <td className="py-3 px-4 text-gray-warm">Proteção contra ataques CSRF em formulários</td>
                    <td className="py-3 px-4 text-gray-warm">Sessão</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <h2>3. O que NÃO usamos</h2>
          <ul>
            <li><strong>Sem Cookies Analíticos:</strong> Não usamos Google Analytics nem nenhuma outra ferramenta para rastrear por onde clica ou quanto tempo passa numa página.</li>
            <li><strong>Sem Cookies de Marketing:</strong> Não rastreamos a sua navegação para lhe mostrar anúncios noutros websites (Retargeting).</li>
            <li><strong>Sem Cookies de Terceiros:</strong> Não partilhamos, vendemos ou cedemos qualquer dado comportamental a empresas externas.</li>
          </ul>

          <h2>4. Gestão de Cookies</h2>
          <p>
            Como utilizamos apenas cookies estritamente necessários para o funcionamento técnico da plataforma, estes não requerem consentimento prévio de acordo com a Diretiva e-Privacy da UE. Se configurar o seu navegador para bloquear todos os cookies, algumas partes do nosso website poderão não funcionar corretamente (por exemplo, submissão de formulários ou login na área de membro).
          </p>
        </article>
      </div>
    </div>
  );
}
