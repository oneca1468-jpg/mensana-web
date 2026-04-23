import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function FounderSignature() {
  return (
    <section className="bg-cream">
      <ScrollReveal className="px-6 md:px-8 py-20 md:py-24 max-w-5xl mx-auto flex flex-col items-center justify-center text-center gap-8 w-full">
        <blockquote className="font-serif text-2xl md:text-3xl text-navy italic max-w-3xl leading-relaxed">
          &quot;O website não vende o Mensana. O website prova que o Mensana merece ser ouvido.&quot;
        </blockquote>
        
        <div className="flex flex-col items-center gap-2 mt-4">
          <div className="w-12 h-12 rounded-full border-2 border-accent bg-white mb-2 overflow-hidden flex items-center justify-center">
            {/* Imagem do fundador entrará aqui */}
            <span className="text-gray-warm font-sans text-xs">Foto</span>
          </div>
          <span className="font-sans font-semibold text-lg text-ink">
            Assinatura do Fundador
          </span>
          <span className="font-sans text-sm text-gray-warm">
            A construir o Mensana
          </span>
        </div>
      </ScrollReveal>
    </section>
  );
}
