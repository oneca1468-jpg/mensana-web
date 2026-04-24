'use client';

import { BookOpen } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const FOUNDATION_PILLS = [
  "Measurement-based care · Lambert 2010",
  "Ecological momentary assessment · Shiffman 2008",
  "Aliança terapêutica digital · Flückiger 2018",
  "APA clinical practice guidelines"
];

export default function FoundationStrip() {
  return (
    <section className="w-full bg-cream py-12 border-y border-stone-200">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <ScrollReveal className="flex flex-col items-center">
          <h4 className="font-sans text-[12px] uppercase tracking-widest text-gray-warm mb-6 text-center">
            Fundamentado em evidência clínica
          </h4>
          <div className="flex flex-wrap justify-center gap-3">
            {FOUNDATION_PILLS.map((text, idx) => (
              <div 
                key={idx}
                className="flex items-center gap-2 bg-white border border-stone-200 rounded-full px-4 py-2 text-[13px] text-gray-warm transition-all duration-200 hover:border-teal hover:text-navy cursor-default"
              >
                <BookOpen className="w-[14px] h-[14px] text-teal flex-shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
