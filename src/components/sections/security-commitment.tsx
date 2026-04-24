'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SecurityCommitmentProps {
  id: string;
  number: string;
  pillLabel: string;
  title: string;
  body: ReactNode;
  proof: ReactNode;
  isFirst?: boolean;
}

export function SecurityCommitment({
  id,
  number,
  pillLabel,
  title,
  body,
  proof,
  isFirst = false,
}: SecurityCommitmentProps) {
  return (
    <motion.section 
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`max-w-4xl mx-auto px-6 md:px-8 py-20 md:py-28 scroll-mt-24 ${
        !isFirst ? "border-t border-stone-200" : ""
      }`}
    >
      <div className="flex items-baseline gap-4">
        <span className="font-serif italic text-[56px] text-teal-600 leading-none">
          {number}
        </span>
        <div className="bg-navy/5 text-navy rounded-full px-4 py-1.5 font-sans font-medium text-[14px]">
          {pillLabel}
        </div>
      </div>

      <h2 className="font-serif text-3xl md:text-4xl italic text-navy mt-4 leading-tight">
        {title}
      </h2>

      <div className="font-sans text-[17px] text-gray-warm max-w-3xl mt-8 leading-[1.6] space-y-6">
        {body}
      </div>

      <div className="bg-cream border-l-4 border-teal-600 p-6 md:p-8 mt-10 rounded-r-lg">
        {proof}
      </div>
    </motion.section>
  );
}
