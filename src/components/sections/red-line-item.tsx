"use client";

import { m } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface RedLineItemProps {
  number: string;
  title: string;
  subtitle: string;
  linkText: string;
  linkHref: string;
  index: number;
}

export function RedLineItem({ number, title, subtitle, linkText, linkHref, index }: RedLineItemProps) {
  return (
    <m.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      className="group flex flex-col md:grid md:grid-cols-[120px_1fr] gap-4 md:gap-8 lg:gap-12 py-10 md:py-12 border-t border-white/10 first:border-t-0 relative"
    >
      {/* Number Column */}
      <div className="flex items-end h-full">
        <m.span 
          initial={{ scale: 0.9 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
          className="font-serif italic text-teal-300 group-hover:text-teal-200 transition-colors duration-300 text-[72px] md:text-[96px] font-normal leading-none tracking-[-0.02em]"
        >
          {number}
        </m.span>
      </div>

      {/* Content Column */}
      <div className="flex flex-col gap-4 relative pl-0 md:pl-6">
        {/* Hover Border Accent */}
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-teal-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block rounded-full" />
        
        <h3 className="font-sans font-semibold text-[24px] md:text-[28px] text-white leading-tight">
          {title}
        </h3>
        
        <p className="font-serif italic text-[18px] md:text-[20px] text-white/80 leading-[1.55] max-w-2xl">
          {subtitle}
        </p>

        <div className="pt-2">
          <Link 
            href={linkHref}
            className="inline-flex items-center gap-1 font-sans font-medium text-[13px] text-teal-300 hover:text-teal-200 underline underline-offset-4 decoration-1 hover:decoration-2 transition-all duration-200 group/link hover:translate-x-0.5"
          >
            <span>&rarr;</span>
            <span>{linkText}</span>
          </Link>
        </div>
      </div>
    </m.div>
  );
}
