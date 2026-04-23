'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { designPartnerSchema, DesignPartnerFormData } from '@/lib/schemas';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export default function DesignPartnerForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DesignPartnerFormData>({
    resolver: zodResolver(designPartnerSchema),
  });

  const onSubmit = async (data: DesignPartnerFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const response = await fetch('/api/design-partner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Ocorreu um erro na submissão.');
      }

      setSubmitStatus('success');
      if (typeof window !== 'undefined' && window.plausible) {
        window.plausible('form_submit', { props: { form_name: 'design_partner' } });
      }
      reset();
    } catch (err: any) {
      setSubmitStatus('error');
      setErrorMessage(err.message || 'Ocorreu um erro inesperado.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="bg-cream-100 p-8 rounded-2xl border border-teal/20 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-16 h-16 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8 text-teal" />
        </div>
        <h3 className="text-2xl font-serif text-navy mb-4">Candidatura Submetida</h3>
        <p className="text-gray-warm">
          Muito obrigado pelo interesse em construir o futuro da psicologia clínica connosco.<br />
          Iremos analisar a sua candidatura e entraremos em contacto brevemente.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-border">
      <div className="mb-8">
        <h2 className="text-2xl font-serif text-navy mb-2">Formulário de Candidatura</h2>
        <p className="text-gray-warm text-sm">
          A admissão ao programa de Design Partners é limitada para garantirmos a qualidade do acompanhamento (apenas 30 vagas). Por favor, preencha o formulário detalhadamente.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Honeypot */}
        <input type="text" {...register('website')} className="hidden" tabIndex={-1} aria-hidden="true" />

        <div className="space-y-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-teal">Dados Pessoais & Profissionais</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="nome" className="block text-sm font-medium text-navy mb-1">Nome Completo *</label>
              <input
                id="nome"
                type="text"
                className={`w-full px-4 py-3 rounded-lg border ${errors.nome ? 'border-danger focus:ring-danger' : 'border-border focus:border-teal focus:ring-teal'} bg-cream-100 focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-opacity-20`}
                placeholder="Dr. João Silva"
                {...register('nome')}
              />
              {errors.nome && <p className="mt-1 text-sm text-danger">{errors.nome.message}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-navy mb-1">Email Profissional *</label>
              <input
                id="email"
                type="email"
                className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-danger focus:ring-danger' : 'border-border focus:border-teal focus:ring-teal'} bg-cream-100 focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-opacity-20`}
                placeholder="joao@clinica.pt"
                {...register('email')}
              />
              {errors.email && <p className="mt-1 text-sm text-danger">{errors.email.message}</p>}
            </div>
            
            <div>
              <label htmlFor="telefone" className="block text-sm font-medium text-navy mb-1">Telefone (Opcional)</label>
              <input
                id="telefone"
                type="tel"
                className={`w-full px-4 py-3 rounded-lg border ${errors.telefone ? 'border-danger focus:ring-danger' : 'border-border focus:border-teal focus:ring-teal'} bg-cream-100 focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-opacity-20`}
                placeholder="+351 900 000 000"
                {...register('telefone')}
              />
            </div>

            <div>
              <label htmlFor="cedula" className="block text-sm font-medium text-navy mb-1">Cédula OPP *</label>
              <input
                id="cedula"
                type="text"
                className={`w-full px-4 py-3 rounded-lg border ${errors.cedula ? 'border-danger focus:ring-danger' : 'border-border focus:border-teal focus:ring-teal'} bg-cream-100 focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-opacity-20`}
                placeholder="12345"
                {...register('cedula')}
              />
              {errors.cedula && <p className="mt-1 text-sm text-danger">{errors.cedula.message}</p>}
            </div>
          </div>
        </div>

        <div className="space-y-6 pt-6 border-t border-border">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-teal">O Seu Contexto</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="anosPratica" className="block text-sm font-medium text-navy mb-1">Anos de Prática *</label>
              <input
                id="anosPratica"
                type="number"
                min="0"
                className={`w-full px-4 py-3 rounded-lg border ${errors.anosPratica ? 'border-danger focus:ring-danger' : 'border-border focus:border-teal focus:ring-teal'} bg-cream-100 focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-opacity-20`}
                placeholder="Ex: 5"
                {...register('anosPratica', { valueAsNumber: true })}
              />
              {errors.anosPratica && <p className="mt-1 text-sm text-danger">{errors.anosPratica.message}</p>}
            </div>

            <div>
              <label htmlFor="pacientesAtivos" className="block text-sm font-medium text-navy mb-1">Média Pacientes Ativos/Mês *</label>
              <input
                id="pacientesAtivos"
                type="number"
                min="0"
                className={`w-full px-4 py-3 rounded-lg border ${errors.pacientesAtivos ? 'border-danger focus:ring-danger' : 'border-border focus:border-teal focus:ring-teal'} bg-cream-100 focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-opacity-20`}
                placeholder="Ex: 20"
                {...register('pacientesAtivos', { valueAsNumber: true })}
              />
              {errors.pacientesAtivos && <p className="mt-1 text-sm text-danger">{errors.pacientesAtivos.message}</p>}
            </div>
            
            <div>
              <label htmlFor="cidade" className="block text-sm font-medium text-navy mb-1">Cidade Principal da Prática *</label>
              <input
                id="cidade"
                type="text"
                className={`w-full px-4 py-3 rounded-lg border ${errors.cidade ? 'border-danger focus:ring-danger' : 'border-border focus:border-teal focus:ring-teal'} bg-cream-100 focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-opacity-20`}
                placeholder="Lisboa"
                {...register('cidade')}
              />
              {errors.cidade && <p className="mt-1 text-sm text-danger">{errors.cidade.message}</p>}
            </div>

            <div>
              <label htmlFor="contexto" className="block text-sm font-medium text-navy mb-1">Contexto Primário *</label>
              <select
                id="contexto"
                className={`w-full px-4 py-3 rounded-lg border ${errors.contexto ? 'border-danger focus:ring-danger' : 'border-border focus:border-teal focus:ring-teal'} bg-cream-100 focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-opacity-20`}
                {...register('contexto')}
              >
                <option value="">Selecione...</option>
                <option value="clinico-privado">Clínica Privada (Consultório próprio)</option>
                <option value="clinico-institucional">Clínica Institucional</option>
                <option value="organizacional">Organizacional / Empresas</option>
                <option value="outro">Outro</option>
              </select>
              {errors.contexto && <p className="mt-1 text-sm text-danger">{errors.contexto.message}</p>}
            </div>
          </div>
        </div>

        <div className="space-y-6 pt-6 border-t border-border">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-teal">A Sua Visão</h3>

          <div>
            <label htmlFor="motivacao" className="block text-sm font-medium text-navy mb-1">Porquê o Mensana? *</label>
            <p className="text-xs text-gray-warm mb-2">O que o atrai no nosso manifesto e porque quer ter acesso antecipado para moldar esta ferramenta?</p>
            <textarea
              id="motivacao"
              rows={4}
              className={`w-full px-4 py-3 rounded-lg border ${errors.motivacao ? 'border-danger focus:ring-danger' : 'border-border focus:border-teal focus:ring-teal'} bg-cream-100 focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-opacity-20 resize-y`}
              placeholder="Ex: Sinto-me exausto com a carga administrativa atual e revejo-me na vossa visão de simetria..."
              {...register('motivacao')}
            ></textarea>
            {errors.motivacao && <p className="mt-1 text-sm text-danger">{errors.motivacao.message}</p>}
          </div>

          <div>
            <label htmlFor="dealbreaker" className="block text-sm font-medium text-navy mb-1">Qual é a sua principal dor hoje na gestão clínica? *</label>
            <p className="text-xs text-gray-warm mb-2">Aquilo que, se o Mensana resolvesse bem, tornaria impossível voltar atrás.</p>
            <textarea
              id="dealbreaker"
              rows={3}
              className={`w-full px-4 py-3 rounded-lg border ${errors.dealbreaker ? 'border-danger focus:ring-danger' : 'border-border focus:border-teal focus:ring-teal'} bg-cream-100 focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-opacity-20 resize-y`}
              placeholder="Ex: Demoro mais de 30 minutos por nota clínica e acabo por as fazer ao fim de semana..."
              {...register('dealbreaker')}
            ></textarea>
            {errors.dealbreaker && <p className="mt-1 text-sm text-danger">{errors.dealbreaker.message}</p>}
          </div>
          
          <div>
            <label htmlFor="disponibilidade" className="block text-sm font-medium text-navy mb-1">Disponibilidade para Feedback *</label>
            <p className="text-xs text-gray-warm mb-2">Os Design Partners comprometem-se a testar funcionalidades e partilhar feedback.</p>
            <select
              id="disponibilidade"
              className={`w-full px-4 py-3 rounded-lg border ${errors.disponibilidade ? 'border-danger focus:ring-danger' : 'border-border focus:border-teal focus:ring-teal'} bg-cream-100 focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-opacity-20`}
              {...register('disponibilidade')}
            >
              <option value="">Selecione...</option>
              <option value="1h/semana">1h por semana (Mínimo requerido)</option>
              <option value="2h/semana">2h por semana</option>
              <option value="3h+/semana">3+ horas por semana</option>
            </select>
            {errors.disponibilidade && <p className="mt-1 text-sm text-danger">{errors.disponibilidade.message}</p>}
          </div>
        </div>

        <div className="space-y-4 pt-4">
          <label className="flex items-start gap-3 cursor-pointer group">
            <div className="relative flex items-start mt-1">
              <input
                type="checkbox"
                className="peer sr-only"
                {...register('compromissoFeedback')}
              />
              <div className={`w-5 h-5 rounded border ${errors.compromissoFeedback ? 'border-danger' : 'border-border'} peer-checked:bg-teal peer-checked:border-teal transition-colors flex items-center justify-center`}>
                <CheckCircle2 className="w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100" />
              </div>
            </div>
            <span className="text-sm text-gray-warm group-hover:text-navy transition-colors">
              Compreendo que ser Design Partner implica testar funcionalidades em fase Beta e partilhar feedback honesto regularmente. *
            </span>
          </label>
          {errors.compromissoFeedback && <p className="text-sm text-danger">{errors.compromissoFeedback.message}</p>}

          <label className="flex items-start gap-3 cursor-pointer group">
            <div className="relative flex items-start mt-1">
              <input
                type="checkbox"
                className="peer sr-only"
                {...register('consentimentoContacto')}
              />
              <div className={`w-5 h-5 rounded border ${errors.consentimentoContacto ? 'border-danger' : 'border-border'} peer-checked:bg-teal peer-checked:border-teal transition-colors flex items-center justify-center`}>
                <CheckCircle2 className="w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100" />
              </div>
            </div>
            <span className="text-sm text-gray-warm group-hover:text-navy transition-colors">
              Concordo em ser contactado pelo Mensana em relação a esta candidatura e ao desenvolvimento do produto. Os meus dados serão tratados de acordo com a <a href="/seguranca" className="text-teal hover:underline">política de privacidade</a>. *
            </span>
          </label>
          {errors.consentimentoContacto && <p className="text-sm text-danger">{errors.consentimentoContacto.message}</p>}
        </div>

        {submitStatus === 'error' && (
          <div className="p-4 bg-danger/10 border border-danger/20 rounded-lg flex items-center gap-3 text-danger">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm">{errorMessage}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-navy text-white font-medium px-8 py-4 rounded-full hover:bg-teal-500 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-md shadow-navy/10"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              A Submeter...
            </>
          ) : (
            'Enviar Candidatura'
          )}
        </button>
      </form>
    </div>
  );
}
