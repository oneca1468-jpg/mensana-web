import ContactForm from "@/components/forms/ContactForm";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function ContactSection() {
  return (
    <section className="bg-cream border-t border-stone-200" id="contact-form">
      <ScrollReveal className="px-6 md:px-8 py-20 md:py-24 max-w-5xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 w-full items-start">
        <div className="flex flex-col gap-6 lg:w-5/12 lg:sticky lg:top-12">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-accent text-teal w-max">
            Para psicólogos em Portugal
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-navy leading-[1.3]">
            Estou a construir com psicólogos, não para psicólogos.
          </h2>
          <p className="text-base text-ink leading-relaxed">
            Preciso muito mais do teu ceticismo do que do teu entusiasmo. Se praticas em Portugal, aceita uma conversa de 30 minutos. Sem pitch. Sem compromisso. Trago as perguntas; tu trazes a realidade.
          </p>
        </div>
        
        <div className="w-full lg:w-7/12">
          <ContactForm />
        </div>
      </ScrollReveal>
    </section>
  );
}
