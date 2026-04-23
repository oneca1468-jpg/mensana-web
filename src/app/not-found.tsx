import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FileQuestion, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6">
      <div className="w-20 h-20 bg-teal/10 rounded-full flex items-center justify-center mb-8 relative">
        <div className="absolute inset-0 bg-gradient-to-tr from-navy to-teal rounded-full animate-spin-slow opacity-20"></div>
        <FileQuestion className="w-10 h-10 text-teal relative z-10" />
      </div>
      
      <h1 className="text-4xl md:text-5xl font-serif text-navy mb-4">
        Perdido no Buraco Escuro do Papel?
      </h1>
      
      <p className="text-lg text-gray-warm max-w-lg mb-10">
        A página que procuras não existe ou foi movida. Provavelmente perdeu-se no meio daquelas notas clínicas que deixaste para fazer ao fim de semana.
      </p>
      
      <Link href="/" className="inline-flex items-center justify-center bg-navy text-white hover:bg-teal font-medium h-12 px-8 rounded-full transition-colors gap-2">
        Voltar à página inicial <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
