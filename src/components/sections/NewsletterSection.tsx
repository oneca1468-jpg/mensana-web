import NewsletterForm from "@/components/forms/NewsletterForm";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function NewsletterSection() {
  return (
    <section className="bg-navy text-white" id="newsletter">
      <ScrollReveal className="px-6 md:px-8 py-20 md:py-24 max-w-4xl mx-auto flex flex-col md:flex-row gap-10 md:gap-16 w-full items-center">
        <div className="flex flex-col gap-4 w-full md:w-1/2">
          <h2 className="font-serif text-3xl md:text-4xl text-white leading-[1.2]">
            Acompanha a construção do Mensana em público
          </h2>
          <p className="text-base text-gray-300 leading-relaxed">
            Nada de spam ou pitchs comerciais. Subscreve para receberes uma ou duas atualizações mensais sobre os bastidores da construção, o que correu bem (e o que falhou).
          </p>
        </div>
        
        <div className="w-full md:w-1/2 bg-white/5 p-6 rounded-xl border border-white/10">
          <NewsletterForm />
        </div>
      </ScrollReveal>
    </section>
  );
}
