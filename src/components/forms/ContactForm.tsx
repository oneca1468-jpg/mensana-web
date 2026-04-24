'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactSchema, ContactFormData } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      consentimentoContacto: true,
      consentimentoNewsletter: false,
    }
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus('loading');
    setErrorMessage('');
    
    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      
      if (!res.ok || !result.ok) {
        throw new Error(result.error || 'Erro ao enviar contacto.');
      }

      setStatus('success');
      if (typeof window !== 'undefined' && window.plausible) {
        window.plausible('form_submit', { props: { form_name: 'contact' } });
      }
      reset();
    } catch (err: unknown) {
      const error = err as Error;
      console.error(error);
      setStatus('error');
      setErrorMessage(error.message || 'Ocorreu um erro ao submeter. Tenta novamente.');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-success/10 border border-success/20 p-6 md:p-8 rounded-xl flex flex-col items-center justify-center text-center gap-4 w-full h-full min-h-[400px]">
        <div className="w-16 h-16 bg-success text-white rounded-full flex items-center justify-center mb-2">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <h3 className="text-2xl font-serif text-navy">Mensagem enviada.</h3>
        <p className="text-ink text-lg">Respondemos em 48h úteis.</p>
        <Button 
          variant="outline" 
          className="mt-6 border-stone-200 text-gray-warm hover:text-navy"
          onClick={() => setStatus('idle')}
        >
          Enviar outra mensagem
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 w-full bg-white p-6 md:p-10 rounded-xl shadow-sm border border-stone-200">
      
      {/* Honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" {...register('website')} tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="nome" className="text-sm font-semibold text-navy">Nome completo</label>
          <input
            id="nome"
            {...register('nome')}
            className={cn("w-full h-11 px-3 rounded-md bg-stone-50 border transition-colors focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal", errors.nome ? "border-danger" : "border-stone-200")}
            placeholder="O teu nome"
          />
          {errors.nome && <span className="text-xs text-danger">{errors.nome.message}</span>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-semibold text-navy">Email profissional</label>
          <input
            id="email"
            type="email"
            {...register('email')}
            className={cn("w-full h-11 px-3 rounded-md bg-stone-50 border transition-colors focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal", errors.email ? "border-danger" : "border-stone-200")}
            placeholder="exemplo@email.com"
          />
          {errors.email && <span className="text-xs text-danger">{errors.email.message}</span>}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contexto" className="text-sm font-semibold text-navy">Em que contexto ages mais frequentemente?</label>
        <select
          id="contexto"
          {...register('contexto')}
          className={cn("w-full h-11 px-3 rounded-md bg-stone-50 border transition-colors focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal appearance-none", errors.contexto ? "border-danger" : "border-stone-200")}
        >
          <option value="">Seleciona uma opção...</option>
          <option value="clinico-privado">Clínico - Consultório Privado</option>
          <option value="clinico-institucional">Clínico - Institucional (Ex: Hospital)</option>
          <option value="organizacional">Psicologia Organizacional</option>
          <option value="academico">Académico</option>
          <option value="comunitario">Comunitário</option>
          <option value="outro">Outro / Estudante</option>
        </select>
        {errors.contexto && <span className="text-xs text-danger">{errors.contexto.message}</span>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="razao" className="text-sm font-semibold text-navy">Porque estás a tentar contactar?</label>
        <select
          id="razao"
          {...register('razao')}
          className={cn("w-full h-11 px-3 rounded-md bg-stone-50 border transition-colors focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal appearance-none", errors.razao ? "border-danger" : "border-stone-200")}
        >
          <option value="">Seleciona uma opção...</option>
          <option value="curiosidade">Apenas curiosidade</option>
          <option value="cetico">Sou cético sobre isto (&quot;Terapia nunca será substituída&quot;)</option>
          <option value="interessado-usar">Quero mesmo usar isto quando lançar</option>
          <option value="design-partner">Interesse em ser Design Partner</option>
          <option value="investigacao">Proposta de investigação acadêmica</option>
          <option value="co-fundador">Potencialmente para me envolver</option>
          <option value="outro">Outro</option>
        </select>
        {errors.razao && <span className="text-xs text-danger">{errors.razao.message}</span>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="mensagem" className="text-sm font-semibold text-navy">Mensagem livre (Opcional mas valorizada)</label>
        <textarea
          id="mensagem"
          {...register('mensagem')}
          rows={4}
          className="w-full p-3 rounded-md bg-stone-50 border border-stone-200 transition-colors focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal resize-none"
          placeholder="O que sentiste ao ler a página? Concordas com a premissa? Discordas?..."
        />
        {errors.mensagem && <span className="text-xs text-danger">{errors.mensagem.message}</span>}
      </div>

      <div className="flex flex-col gap-3 pt-2">
        <div className="flex flex-row items-start gap-3">
          <input
            id="consentimentoContacto"
            type="checkbox"
            {...register('consentimentoContacto')}
            className="mt-1 w-4 h-4 text-teal focus:ring-teal border-stone-300 rounded"
          />
          <label htmlFor="consentimentoContacto" className="text-sm text-gray-warm leading-snug">
            Aceito que o Mensana use o meu email apenas para responder a esta mensagem.{' '}
            <Link href="/legal/privacidade" className="text-teal hover:underline inline">Ver política de privacidade.</Link>
          </label>
        </div>
        {errors.consentimentoContacto && <span className="text-xs text-danger pl-7">{errors.consentimentoContacto.message}</span>}

        <div className="flex flex-row items-start gap-3">
          <input
            id="consentimentoNewsletter"
            type="checkbox"
            {...register('consentimentoNewsletter')}
            className="mt-1 w-4 h-4 text-teal focus:ring-teal border-stone-300 rounded"
          />
          <label htmlFor="consentimentoNewsletter" className="text-sm text-gray-warm leading-snug">
            Quero receber uma ou duas atualizações mensais na newsletter sobre a construção do Mensana.
          </label>
        </div>
      </div>

      {status === 'error' && (
        <div className="p-3 bg-danger/10 border border-danger/20 rounded-md">
          <p className="text-sm text-danger">{errorMessage}</p>
          {!errorMessage.includes('escreve direto') && (
            <p className="text-sm text-danger mt-1">Ou escreve direto para contacto@mensana.pt</p>
          )}
        </div>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-navy text-white hover:bg-teal h-12 text-base mt-2 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            A enviar...
          </>
        ) : (
          "Enviar contacto"
        )}
      </Button>
    </form>
  );
}
