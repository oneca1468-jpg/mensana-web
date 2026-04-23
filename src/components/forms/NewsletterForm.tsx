'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { newsletterSchema, NewsletterFormData } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function NewsletterForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      consentimentoContacto: true,
    }
  });

  const onSubmit = async (data: NewsletterFormData) => {
    setStatus('loading');
    setErrorMessage('');
    
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      
      if (!res.ok || !result.ok) {
        throw new Error(result.error || 'Erro ao subscrever newsletter.');
      }

      setStatus('success');
      if (typeof window !== 'undefined' && window.plausible) {
        window.plausible('form_submit', { props: { form_name: 'newsletter' } });
      }
      reset();
    } catch (err: unknown) {
      const error = err as Error;
      console.error(error);
      setStatus('error');
      setErrorMessage(error.message || 'Ocorreu um erro inesperado.');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-success/10 border border-success p-6 rounded-xl flex flex-col items-start gap-2 w-full h-full justify-center">
        <h3 className="text-xl font-serif text-navy">Incrição concluída ✅</h3>
        <p className="text-ink text-sm">Vais começar a receber os nossos relatos de bastidores sobre a evolução do Mensana em breve.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 w-full">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <input type="text" {...register('website')} tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col md:flex-row gap-3 w-full">
        <div className="flex-1 flex flex-col gap-1 w-full relative">
          <input
            id="newsletter-email"
            type="email"
            {...register('email')}
            className={cn("w-full h-12 px-4 rounded-md bg-white border transition-colors focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal", errors.email ? "border-danger" : "border-stone-200")}
            placeholder="O teu email"
          />
          {errors.email && <span className="text-xs text-danger absolute -bottom-5 left-1">{errors.email.message}</span>}
        </div>
        
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-teal text-white hover:bg-navy h-12 px-6 rounded-md transition-colors whitespace-nowrap disabled:opacity-70 disabled:cursor-not-allowed shrink-0"
        >
          {isSubmitting ? (
            <Loader2 className="h-5 w-5 animate-spin mx-auto" />
          ) : (
            "Acompanhar"
          )}
        </Button>
      </div>

      <div className="flex flex-row items-start gap-2 pt-3">
        <input
          id="newsletter-consent"
          type="checkbox"
          {...register('consentimentoContacto')}
          className="mt-1 w-4 h-4 text-teal focus:ring-teal border-stone-300 rounded shrink-0"
        />
        <label htmlFor="newsletter-consent" className="text-xs text-gray-warm leading-tight">
          Aceito guardar o meu email para a newsletter. A subscrição pode ser cancelada a qualquer momento. {' '}
          <Link href="/legal/privacidade" className="underline hover:text-navy">Privacidade</Link>.
        </label>
      </div>
      {errors.consentimentoContacto && <span className="text-xs text-danger">{errors.consentimentoContacto.message}</span>}

      {status === 'error' && (
        <div className="mt-2 text-sm text-danger font-medium">
          {errorMessage}
        </div>
      )}
    </form>
  );
}
