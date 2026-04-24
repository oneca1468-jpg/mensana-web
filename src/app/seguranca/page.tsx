'use client';

import { SecurityCommitment } from "@/components/sections/security-commitment";
import { CheckCircle2, Clock, Mail } from "lucide-react";

export default function SecurityPage() {
  const currentDate = new Date().toLocaleDateString('pt-PT', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="w-full bg-white flex flex-col items-center">
      
      {/* SECÇÃO 1 — HERO */}
      <section className="w-full bg-cream py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center flex flex-col items-center">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-[13px] font-medium bg-teal/10 text-teal-700 mb-8">
            Compromissos
          </div>
          
          <h1 className="font-serif italic text-navy text-4xl md:text-6xl tracking-tight leading-[1.1]">
            A tua infraestrutura clínica não pode ser um segredo.
          </h1>
          
          <p className="font-sans text-[18px] md:text-[20px] text-gray-warm mt-8 max-w-2xl leading-relaxed">
            Tudo o que construímos. Tudo o que não construímos. Tudo o que prometemos nunca construir. Escrito aqui para ser verificável — e contestado se encontrares algo mal.
          </p>

          <div className="mt-12 w-full border-t border-b border-stone-200 py-4 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 font-sans text-[13px] text-gray-warm italic">
            <span>Última atualização: {currentDate}</span>
            <span className="hidden sm:inline">·</span>
            <span>Versão 0.1</span>
            <span className="hidden sm:inline">·</span>
            <span>Submetido a revisão externa a cada lançamento major.</span>
          </div>
        </div>
      </section>

      {/* COMPROMISSO 01 · ÂMBITO DE USO */}
      <SecurityCommitment
        isFirst={true}
        id="escopo"
        number="01"
        pillLabel="Âmbito de uso"
        title="Mensana é uma infraestrutura clínica. Não é mais nada."
        body={
          <>
            <p>
              Mensana existe para devolver ao consultório o contexto que se perde entre sessões. É um espaço digital estruturado onde o paciente regista o que vive, e onde o psicólogo chega com 90 segundos de leitura em vez de 10 minutos de recapitulação.
            </p>
            <p>
              Não é uma app de terapia. Não é um chatbot. Não é um diagnóstico automático. Não é um tracker de humor genérico. Não é um substituto do trabalho clínico.
            </p>
            <p>
              Se alguma vez confundires Mensana com uma dessas coisas, a culpa é nossa por ter falhado a comunicar. Escreve para <a href="mailto:contacto@mensana.pt" className="text-teal-600 hover:underline">contacto@mensana.pt</a>.
            </p>
          </>
        }
        proof={
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-3">
              <span className="font-sans text-[14px] uppercase tracking-wide text-gray-warm font-semibold">O QUE MENSANA É</span>
              <p className="font-sans text-[14px] text-navy leading-relaxed">
                Infraestrutura clínica para psicólogos licenciados. Estruturação de registos entre sessões. Síntese organizada por domínios clínicos. Espaço de transparência radical paciente-psicólogo.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-sans text-[14px] uppercase tracking-wide text-gray-warm font-semibold">O QUE MENSANA NÃO É</span>
              <p className="font-sans text-[14px] text-navy leading-relaxed">
                App de terapia. Chatbot conversacional. Diagnóstico automático. Tracker de humor genérico. Ferramenta de auto-ajuda. Substituto do psicólogo — nem em emergência, nem em rotina.
              </p>
            </div>
          </div>
        }
      />

      {/* COMPROMISSO 02 · INFRAESTRUTURA */}
      <SecurityCommitment
        id="infraestrutura"
        number="02"
        pillLabel="Infraestrutura"
        title="Servidores em Frankfurt. Encriptação por defeito. Sem exceções."
        body={
          <>
            <p>
              GDPR Artigo 9 não é uma checkbox de compliance. É o chão onde toda a arquitetura assenta desde a primeira linha de código.
            </p>
            <p>
              Dados clínicos nunca saem da União Europeia. Qualquer texto do paciente é processado por modelos de linguagem EU-hosted — sem API calls para fora de jurisdição europeia. Encriptação em trânsito e em repouso, sempre.
            </p>
            <p>
              Quando tiveres dúvidas sobre onde um dado específico está guardado, perguntas. Respondemos em 72 horas com o caminho completo.
            </p>
          </>
        }
        proof={
          <div className="flex flex-col">
            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-[14px] text-navy">
                <tbody>
                  <tr className="border-b border-stone-200">
                    <td className="py-3 font-medium pr-4 align-top w-1/3">Hosting</td>
                    <td className="py-3 text-gray-warm">Supabase EU · Frankfurt (AWS eu-central-1)</td>
                  </tr>
                  <tr className="border-b border-stone-200">
                    <td className="py-3 font-medium pr-4 align-top w-1/3">Encriptação em repouso</td>
                    <td className="py-3 text-gray-warm">AES-256 · transparent data encryption</td>
                  </tr>
                  <tr className="border-b border-stone-200">
                    <td className="py-3 font-medium pr-4 align-top w-1/3">Encriptação em trânsito</td>
                    <td className="py-3 text-gray-warm">TLS 1.3 · HSTS preload</td>
                  </tr>
                  <tr className="border-b border-stone-200">
                    <td className="py-3 font-medium pr-4 align-top w-1/3">Autenticação</td>
                    <td className="py-3 text-gray-warm">Supabase Auth · MFA obrigatório para psicólogos</td>
                  </tr>
                  <tr className="border-b border-stone-200">
                    <td className="py-3 font-medium pr-4 align-top w-1/3">LLM para texto clínico</td>
                    <td className="py-3 text-gray-warm">TBD — shortlist EU-hosted (validar antes do piloto)</td>
                  </tr>
                  <tr className="border-b border-stone-200">
                    <td className="py-3 font-medium pr-4 align-top w-1/3">Audit logs</td>
                    <td className="py-3 text-gray-warm">Retidos 12 meses · acessíveis mediante pedido</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-medium pr-4 align-top w-1/3">Backups</td>
                    <td className="py-3 text-gray-warm">Encriptados · retidos 30 dias · apagados imediatamente após retirada de consentimento</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="font-sans text-[12px] italic text-gray-warm mt-4">
              TBD = a decidir em Junho 2026 com input do advisory clínico. A escolha final é publicada aqui com justificação técnica.
            </p>
          </div>
        }
      />

      {/* COMPROMISSO 03 · O QUE A IA FAZ E NÃO FAZ */}
      <SecurityCommitment
        id="ia"
        number="03"
        pillLabel="O que a IA faz e não faz"
        title="A IA organiza. A IA destaca. A IA nunca interpreta."
        body={
          <>
            <p>
              Chamar o nosso componente de inteligência artificial é tecnicamente correto e eticamente incompleto. O que fazemos é muito mais modesto do que a palavra sugere.
            </p>
            <p>
              Sumariza o que o paciente escreveu. Organiza por domínios clínicos standard (humor, sono, relações, sinais de alerta). Destaca palavras-chave pré-definidas que o psicólogo configurou como relevantes.
            </p>
            <p>
              Não conclui nada. Não formula nada. Não sugere nada. Não aprende em cima dos dados pessoais do paciente — os modelos são de inferência, nunca de treino em dados clínicos.
            </p>
          </>
        }
        proof={
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-3">
              <span className="font-sans text-[14px] uppercase tracking-wide text-gray-warm font-semibold">O QUE A IA FAZ</span>
              <p className="font-sans text-[14px] text-navy leading-relaxed">
                Sumariza texto que o paciente escreveu. Organiza por domínios clínicos pré-definidos. Destaca palavras-chave configuradas pelo psicólogo. Estrutura temporal (antes/depois, padrões entre sessões).
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-sans text-[14px] uppercase tracking-wide text-gray-warm font-semibold">O QUE A IA NUNCA FAZ</span>
              <p className="font-sans text-[14px] text-navy leading-relaxed">
                Diagnostica. Interpreta clinicamente. Sugere intervenção. Dá conselhos ao paciente. Comunica com o paciente sem intermediação do psicólogo. Treina-se em cima dos dados pessoais do paciente ou do psicólogo.
              </p>
            </div>
          </div>
        }
      />

      {/* COMPROMISSO 04 · ROADMAP REGULATÓRIO */}
      <SecurityCommitment
        id="regulatorio"
        number="04"
        pillLabel="Roadmap Regulatório"
        title="Não lançamos institucionalmente sem certificação clínica."
        body={
          <>
            <p>
              Uma ferramenta que toca dados de saúde em Portugal está sujeita a GDPR Artigo 9. Uma ferramenta que pretende influenciar decisão clínica está sujeita a Medical Device Regulation.
            </p>
            <p>
              Mensana vai ser submetida a certificação CE MDR Classe IIa antes de qualquer uso institucional (hospitais, seguradoras, SNS). Isto demora tempo. Não vamos acelerar à custa de segurança.
            </p>
            <p>
              Este é o caminho honesto, publicado para ser cobrado.
            </p>
          </>
        }
        proof={
          <div className="flex flex-col gap-6 relative before:absolute before:inset-y-0 before:left-2.5 before:w-[1px] before:bg-teal-600/30">
            
            <div className="relative pl-10">
              <div className="absolute left-0 top-1 w-5 h-5 rounded-full bg-teal-600 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              </div>
              <h4 className="font-sans text-[15px] font-semibold text-navy">FASE 1 · Descoberta (Abril–Agosto 2026)</h4>
              <p className="font-sans text-[14px] text-navy mt-1">20+ entrevistas com psicólogos clínicos portugueses. Sem linha de código escrita até insight clínico validado.</p>
              <span className="inline-block mt-2 font-sans text-[12px] uppercase tracking-wide text-teal-700 bg-teal-600/10 px-2 py-0.5 rounded">Em curso</span>
            </div>

            <div className="relative pl-10">
              <div className="absolute left-0 top-1 w-5 h-5 rounded-full border-2 border-teal-600/30 bg-cream flex items-center justify-center"></div>
              <h4 className="font-sans text-[15px] font-semibold text-navy">FASE 2 · Co-construção (Setembro–Dezembro 2026)</h4>
              <p className="font-sans text-[14px] text-gray-warm mt-1">10 design partners acompanham o protótipo semana a semana. Iteração sobre wireframes, não sobre produto em produção.</p>
              <span className="inline-block mt-2 font-sans text-[12px] uppercase tracking-wide text-gray-warm bg-stone-200 px-2 py-0.5 rounded">Planeado</span>
            </div>

            <div className="relative pl-10">
              <div className="absolute left-0 top-1 w-5 h-5 rounded-full border-2 border-teal-600/30 bg-cream flex items-center justify-center"></div>
              <h4 className="font-sans text-[15px] font-semibold text-navy">FASE 3 · Piloto clínico (Janeiro–Março 2027)</h4>
              <p className="font-sans text-[14px] text-gray-warm mt-1">5 psicólogos licenciados · 20 pacientes voluntários informados · 6 meses de uso monitorizado com DPIA completa.</p>
              <span className="inline-block mt-2 font-sans text-[12px] uppercase tracking-wide text-gray-warm bg-stone-200 px-2 py-0.5 rounded">Planeado</span>
            </div>

            <div className="relative pl-10">
              <div className="absolute left-0 top-1 w-5 h-5 rounded-full border-2 border-teal-600/30 bg-cream flex items-center justify-center"></div>
              <h4 className="font-sans text-[15px] font-semibold text-navy">FASE 4 · Submissão MDR (Abril–Setembro 2027)</h4>
              <p className="font-sans text-[14px] text-gray-warm mt-1">Dossier técnico completo. Notified body europeu. Certificação CE MDR Classe IIa submetida.</p>
              <span className="inline-block mt-2 font-sans text-[12px] uppercase tracking-wide text-gray-warm bg-stone-200 px-2 py-0.5 rounded">Planeado</span>
            </div>

            <div className="relative pl-10">
              <div className="absolute left-0 top-1 w-5 h-5 rounded-full border-2 border-teal-600/30 bg-cream flex items-center justify-center"></div>
              <h4 className="font-sans text-[15px] font-semibold text-navy">FASE 5 · Uso institucional (2028+)</h4>
              <p className="font-sans text-[14px] text-gray-warm mt-1">Só após aprovação MDR. Nunca antes.</p>
              <span className="inline-block mt-2 font-sans text-[12px] uppercase tracking-wide text-gray-warm bg-stone-200 px-2 py-0.5 rounded">Condicional</span>
            </div>

          </div>
        }
      />

      {/* COMPROMISSO 05 · OS TEUS DIREITOS */}
      <SecurityCommitment
        id="direitos"
        number="05"
        pillLabel="Os teus direitos"
        title="Dono dos dados és tu. Sempre foste. Sempre serás."
        body={
          <>
            <p>
              GDPR dá-te direitos. Mensana executa-os sem fricção.
            </p>
            <p>
              Acesso total aos teus dados, a qualquer momento, em PDF ou CSV. Correção imediata se algo que o Mensana inferiu não representa a tua experiência. Apagamento total em 24 horas após pedido, sem backups defensivos escondidos.
            </p>
            <p>
              Retirada de consentimento num clique. Não precisas de justificar. Não precisas de pedir licença.
            </p>
          </>
        }
        proof={
          <ul className="flex flex-col gap-4 font-sans text-[14px] text-navy">
            <li><strong className="text-teal-700">ACESSO ·</strong> Pedes, recebes tudo em PDF ou CSV em 72 horas.</li>
            <li><strong className="text-teal-700">CORREÇÃO ·</strong> Editas qualquer síntese que não reflete a tua experiência.</li>
            <li><strong className="text-teal-700">APAGAMENTO ·</strong> 24h após pedido, tudo apagado. Sem backups escondidos.</li>
            <li><strong className="text-teal-700">PORTABILIDADE ·</strong> Levas os teus dados para outro sistema se quiseres.</li>
            <li><strong className="text-teal-700">RETIRADA DE CONSENTIMENTO ·</strong> Um clique. Apaga tudo automaticamente.</li>
            <li><strong className="text-teal-700">OPOSIÇÃO ·</strong> Opões-te a qualquer processamento específico sem perder acesso.</li>
          </ul>
        }
      />

      {/* SECÇÃO 7 — QUEM RESPONDE */}
      <section id="contacto-privacidade" className="w-full bg-navy text-white py-20 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <h2 className="font-serif italic text-white text-3xl md:text-4xl">
            Quem responde quando tens uma dúvida.
          </h2>
          <p className="font-sans text-[18px] text-white/80 mt-6 leading-relaxed">
            Mensana ainda é pequeno. O responsável pela proteção de dados ainda é a mesma pessoa que escreve o código — o que torna a resposta mais rápida, não mais lenta. Quando crescermos, designamos DPO externa certificada e publicamos aqui o contacto direto.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            <div className="bg-white/5 border border-white/10 p-6 rounded-lg flex flex-col gap-4">
              <span className="font-sans text-[14px] uppercase tracking-wide text-teal-300 font-semibold">Proteção de dados</span>
              <a 
                href="mailto:privacidade@mensana.pt" 
                aria-label="Contactar sobre privacidade"
                className="font-sans text-[16px] text-white hover:text-teal-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-sm"
              >
                privacidade@mensana.pt
              </a>
              <div className="flex items-center gap-2 mt-auto font-sans text-[13px] text-white/60">
                <Clock className="w-4 h-4" />
                <span>SLA de resposta: 72 horas úteis</span>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-lg flex flex-col gap-4">
              <span className="font-sans text-[14px] uppercase tracking-wide text-teal-300 font-semibold">Segurança técnica</span>
              <a 
                href="mailto:seguranca@mensana.pt" 
                aria-label="Contactar sobre segurança"
                className="font-sans text-[16px] text-white hover:text-teal-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-sm"
              >
                seguranca@mensana.pt
              </a>
              <div className="flex items-start gap-2 mt-auto font-sans text-[13px] text-white/60">
                <Clock className="w-4 h-4 mt-0.5 shrink-0" />
                <span>SLA de resposta: 48 horas úteis · 4 horas se for vulnerabilidade</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECÇÃO 8 — CTA FINAL */}
      <section className="w-full bg-cream py-20">
        <div className="max-w-3xl mx-auto px-6 md:px-8 text-center flex flex-col items-center">
          <h2 className="font-serif italic text-navy text-[28px] md:text-3xl leading-tight">
            Encontraste algo mal? Algo incompleto? Algo que devia estar aqui e não está?
          </h2>
          
          <a 
            href="mailto:eduardo@mensana.pt" 
            aria-label="Escrever ao fundador Eduardo"
            className="mt-8 bg-teal-600 hover:bg-teal-700 text-white font-sans font-medium text-[16px] px-6 py-3 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          >
            Escrever ao Eduardo · eduardo@mensana.pt
          </a>

          <p className="font-sans text-[13px] text-gray-warm italic mt-6 max-w-lg">
            Prémio por bug técnico documentado: café num café bom em Lisboa ou Porto.<br/>
            Prémio por bug ético documentado: re-escrita desta página e café.
          </p>
        </div>
      </section>

    </div>
  );
}
