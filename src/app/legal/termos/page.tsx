import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Termos e Condições | Mensana',
  description: 'Regras de utilização da plataforma Mensana e isenções de responsabilidade clínica.',
};

export default function TermosPage() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-serif text-navy mb-4">Termos e Condições</h1>
        <p className="text-gray-warm mb-12">Última atualização: 22 de Abril de 2026</p>
        
        <article className="prose prose-lg prose-teal max-w-none text-navy">
          <div className="bg-cream-100 p-6 rounded-2xl mb-12 border border-border">
            <h2 className="text-xl font-serif mt-0 mb-4 text-navy">Índice</h2>
            <ul className="list-none pl-0 space-y-2 mt-0">
              <li><a href="#1-aceitacao" className="text-teal no-underline hover:underline">1. Aceitação dos Termos</a></li>
              <li><a href="#2-natureza" className="text-teal no-underline hover:underline">2. Natureza do Serviço e Ferramenta de Apoio</a></li>
              <li><a href="#3-responsabilidade" className="text-teal no-underline hover:underline">3. Exclusão de Responsabilidade Clínica (IMPORTANTE)</a></li>
              <li><a href="#4-deveres" className="text-teal no-underline hover:underline">4. Deveres do Profissional</a></li>
              <li><a href="#5-propriedade" className="text-teal no-underline hover:underline">5. Propriedade Intelectual</a></li>
            </ul>
          </div>

          <h2 id="1-aceitacao">1. Aceitação dos Termos</h2>
          <p>
            Ao aceder ou utilizar a plataforma Mensana, o Utilizador (Psicólogo Clínico, Clínica ou Instituição) concorda em submeter-se a estes Termos e Condições. Se não concordar com qualquer parte destes termos, não deverá utilizar o nosso serviço.
          </p>

          <h2 id="2-natureza">2. Natureza do Serviço</h2>
          <p>
            O Mensana é uma infraestrutura de software SaaS (Software as a Service) desenhada exclusivamente para auxiliar psicólogos clínicos na otimização de processos administrativos e na geração de resumos baseados nas suas sessões. O Mensana <strong>não é um dispositivo médico</strong> (na sua fase atual) e não realiza diagnósticos, aconselhamento terapêutico ou avaliações clínicas de qualquer espécie.
          </p>

          <h2 id="3-responsabilidade">3. Exclusão de Responsabilidade Clínica</h2>
          <div className="bg-danger/5 border border-danger/20 p-6 rounded-xl my-8">
            <p className="mt-0 font-medium text-navy">O Mensana atua estritamente como um assistente administrativo baseado em software.</p>
            <p>
              A <strong>responsabilidade clínica total, absoluta e inalienável</strong> pela avaliação, diagnóstico, intervenção e acompanhamento do paciente pertence exclusivamente ao Profissional de Saúde. O Mensana não assume qualquer responsabilidade por decisões clínicas tomadas com base (ou apesar) dos resumos gerados pela plataforma. A Inteligência Artificial pode cometer erros ou omitir contexto ("alucinações"); a revisão e aprovação final da nota clínica é um dever ético e legal do Profissional.
            </p>
            <p className="mb-0 text-danger font-semibold">
              Emergências: O Mensana não monitoriza notas para deteção de risco iminente de vida. Em caso de crise ou ideação suicida, o paciente deve ser imediatamente encaminhado para o SNS 24 (808 24 24 24) ou para a SOS Voz Amiga (213 544 545).
            </p>
          </div>

          <h2 id="4-deveres">4. Deveres do Profissional</h2>
          <p>Ao utilizar o Mensana, o profissional compromete-se a:</p>
          <ul>
            <li>Manter uma licença profissional válida (ex: Cédula da OPP em Portugal).</li>
            <li>Obter consentimento informado prévio, explícito e documentado do paciente antes de gravar qualquer sessão.</li>
            <li>Rever meticulosamente todos os resumos e transcrições gerados antes de os integrar no processo clínico oficial do paciente.</li>
            <li>Não partilhar as suas credenciais de acesso com terceiros.</li>
          </ul>

          <h2 id="5-propriedade">5. Propriedade Intelectual</h2>
          <p>
            A plataforma, o seu código-fonte, algoritmos de estruturação, design e marca "Mensana" são propriedade exclusiva dos seus criadores. É expressamente proibida a engenharia reversa, cópia ou distribuição não autorizada do nosso software.
          </p>
        </article>
      </div>
    </div>
  );
}
