import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function Footer() {
  return (
    <footer className="bg-cream border-t border-stone-200">
      <ScrollReveal className="px-6 md:px-8 py-16 md:py-20 max-w-5xl mx-auto flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="flex flex-col gap-6">
            <span className="font-serif font-bold text-2xl text-navy">Mensana</span>
            <p className="text-sm text-gray-warm leading-relaxed max-w-sm">
              Não é uma pitch deck online e investidores não são público primário. Se és investidor ou jornalista de saúde e queres conhecer a história do Mensana, contacta-me de forma direta.
            </p>
            <div className="flex flex-col gap-2 mt-2">
              <a href="mailto:hello@mensana.pt" className="text-teal hover:underline text-sm font-medium">
                hello@mensana.pt
              </a>
              <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline text-sm font-medium">
                LinkedIn
              </a>
            </div>
          </div>
          
          <div className="flex flex-col md:items-end gap-4 md:gap-6 pt-2">
            <h4 className="font-sans font-semibold text-ink text-sm uppercase tracking-wider">Legal</h4>
            <nav className="flex flex-col md:items-end gap-3">
              <Link href="/legal/termos" className="text-sm text-gray-warm hover:text-navy transition-colors">
                Termos e Condições
              </Link>
              <Link href="/legal/privacidade" className="text-sm text-gray-warm hover:text-navy transition-colors">
                Política de Privacidade
              </Link>
              <Link href="/legal/cookies" className="text-sm text-gray-warm hover:text-navy transition-colors">
                Política de Cookies
              </Link>
            </nav>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-stone-200/60 mt-4 gap-4">
          <p className="text-xs text-gray-warm">
            &copy; {new Date().getFullYear()} Mensana. Todos os direitos reservados.
          </p>
          <p className="text-xs text-gray-warm italic text-center sm:text-right">
            Sempre em construção, com psicólogos reais.
          </p>
        </div>
      </ScrollReveal>
    </footer>
  );
}
