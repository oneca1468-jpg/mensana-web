"use client";

import { m } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CardContent {
  id: string;
  number: string;
  title: string;
  claim: string;
  patientMock: React.ReactNode;
  psychologistMock: React.ReactNode;
  details: string[];
  reference: string;
  highlight?: boolean;
}

export function HowItWorksCard({ content, index }: { content: CardContent, index: number }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ scale: 1.01 }}
      className={cn(
        "h-full flex flex-col bg-white border rounded-[12px] p-8 md:p-10 transition-colors duration-200 group relative overflow-hidden w-full",
        content.highlight 
          ? "border-teal shadow-lg md:col-span-5 col-span-12" 
          : "border-stone-200 hover:border-teal hover:shadow-sm md:col-span-4 lg:col-span-3 col-span-12"
      )}
    >
      <div className="font-serif italic text-5xl text-teal mb-4 leading-none">{content.number}</div>
      <h3 className="font-semibold text-[20px] text-navy mb-3">{content.title}</h3>
      <p className="text-[18px] text-gray-warm leading-[1.5] mb-8">{content.claim}</p>

        <div className="flex-1 flex flex-col min-h-0">
          <Tabs defaultValue="patient" className="w-full flex-grow flex flex-col">
            <TabsList className="grid w-full grid-cols-2 bg-cream p-1 rounded-lg shrink-0">
              <TabsTrigger 
                value="patient"
                aria-label="Vista do paciente"
                className="rounded-md data-[state=active]:bg-navy data-[state=active]:text-white text-gray-warm hover:text-navy transition-all"
              >
                Paciente
              </TabsTrigger>
              <TabsTrigger 
                value="psychologist"
                aria-label="Vista do psicólogo"
                className="rounded-md data-[state=active]:bg-navy data-[state=active]:text-white text-gray-warm hover:text-navy transition-all"
              >
                Psicólogo
              </TabsTrigger>
          </TabsList>

          <div className="mt-6 flex-grow relative">
            <TabsContent value="patient" className="h-full m-0 data-[state=inactive]:hidden focus-visible:outline-none">
              <m.div
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                {content.patientMock}
              </m.div>
            </TabsContent>
            
            <TabsContent value="psychologist" className="h-full m-0 data-[state=inactive]:hidden focus-visible:outline-none">
              <m.div
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                {content.psychologistMock}
              </m.div>
            </TabsContent>
          </div>
        </Tabs>

        <ul className="space-y-3 mt-8 mb-8 shrink-0">
          {content.details.map((detail, i) => (
            <li key={i} className="flex items-start gap-3">
              <Check className="w-4 h-4 text-teal mt-0.5 shrink-0" />
              <span className="text-sm text-gray-warm leading-tight">{detail}</span>
            </li>
          ))}
          </ul>
        </div>

        <div className="text-[12px] italic text-gray-warm mt-auto pt-6 border-t border-stone-200 shrink-0">
          Fundamento clínico: {content.reference}
        </div>
    </m.div>
  );
}
