import type { Metadata } from 'next';
import { Inter, Crimson_Text } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const crimson = Crimson_Text({
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-crimson',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | Mensana',
    default: 'Mensana · Infraestrutura digital para psicólogos em Portugal',
  },
  description: 'Um espaço digital entre sessões, construído com psicólogos licenciados. Devolve ao consultório o que o caderno perde.',
  metadataBase: new URL('https://mensana.pt'),
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    url: 'https://mensana.pt',
    siteName: 'Mensana',
    title: 'Mensana · A cada sessão, dez minutos perdidos a recuperar contexto.',
    description: 'Um espaço digital entre sessões, construído com psicólogos licenciados. Devolve ao consultório o que o caderno perde.',
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Mensana',
    url: 'https://mensana.pt',
    logo: 'https://mensana.pt/icon.png',
    description: 'Infraestrutura digital para psicólogos em Portugal.',
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'geral@mensana.pt',
      contactType: 'customer support'
    }
  };

  return (
    <html lang="pt-PT" className={cn(inter.variable, crimson.variable)}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script defer data-domain="mensana.pt" src="https://plausible.io/js/script.js"></script>
        <script dangerouslySetInnerHTML={{ __html: 'window.plausible = window.plausible || function() { (window.plausible.q = window.plausible.q || []).push(arguments) }' }}></script>
      </head>
      <body className="antialiased font-sans bg-background text-foreground flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
