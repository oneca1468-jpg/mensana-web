import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Segurança e compromissos",
  description: "Tudo o que construímos, tudo o que não construímos, tudo o que prometemos nunca construir. Infraestrutura clínica em Portugal, GDPR Art. 9, roadmap CE MDR Classe IIa.",
  openGraph: {
    title: "Segurança e compromissos · Mensana",
    description: "Tudo o que construímos, tudo o que não construímos, tudo o que prometemos nunca construir. Infraestrutura clínica em Portugal, GDPR Art. 9, roadmap CE MDR Classe IIa.",
  }
};

export default function SecurityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
