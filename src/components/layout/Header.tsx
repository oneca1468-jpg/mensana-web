'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle } from 'lucide-react';
import { motion, useScroll } from 'framer-motion';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export default function Header() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setIsScrolled(latest > 20);
    });
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <motion.header 
      className={cn(
        "sticky top-0 z-50 w-full px-6 md:px-8 py-4 transition-all duration-200",
        isScrolled ? "bg-cream/80 backdrop-blur-md border-b border-stone-200/50 shadow-sm" : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-[10px]" aria-label="Mensana, voltar ao início">
          <Image 
            src="/logo-icon-navy.svg" 
            alt="" 
            width={32} 
            height={32} 
            priority
          />
          <span className="font-sans font-semibold text-[18px] text-navy hidden sm:block">
            Mensana
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
          <Link href="/para-psicologos" className="font-sans font-medium text-[15px] text-navy/80 hover:text-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cream rounded-sm">
            Para psicólogos
          </Link>
          <Link href="#seguranca" className="font-sans font-medium text-[15px] text-navy/80 hover:text-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cream rounded-sm">
            Segurança
          </Link>
          <Link href="#fundamento" className="font-sans font-medium text-[15px] text-navy/80 hover:text-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cream rounded-sm">
            Sobre
          </Link>
        </nav>

        <Link 
          href="#contacto" 
          className="inline-flex items-center gap-2 border border-navy/20 text-navy hover:bg-navy hover:text-white transition-colors duration-200 rounded-full px-5 py-2 font-sans font-medium text-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
        >
          <MessageCircle className="w-4 h-4" />
          Conversar
        </Link>
      </div>
    </motion.header>
  );
}
