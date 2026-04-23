"use client";

import { motion } from "framer-motion";

export function HowItWorksTimeline() {
  return (
    <div className="hidden md:block w-full py-12 relative mb-8">
      <div className="max-w-4xl mx-auto flex items-center justify-between relative h-16">
        {/* Texts */}
        <div className="absolute -top-6 left-0 text-sm font-semibold text-navy">Sessão A</div>
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-sm italic text-gray-warm">7-14 dias entre sessões</div>
        <div className="absolute -top-6 right-0 text-sm font-semibold text-navy">Sessão B</div>

        {/* Base Line */}
        <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-border -translate-y-1/2 z-0" />

        {/* Animated Line */}
        <motion.div 
          className="absolute top-1/2 left-0 h-[2px] bg-teal -translate-y-1/2 z-0 origin-left"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ width: '100%' }}
        />

        {/* Dots representing the 3 pieces */}
        {[1, 2, 3].map((dot, index) => (
          <div
            key={dot}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-10"
            style={{ left: `${(index + 1) * 25}%` }}
          >
            <motion.div
              className="w-4 h-4 rounded-full bg-white border-2 border-teal relative"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.3 + index * 0.15, duration: 0.3 }}
            >
              <motion.div 
                className="absolute inset-0 -m-1 rounded-full bg-teal/20"
                animate={{ scale: [1, 1.3, 1], opacity: [0, 0.5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
              />
            </motion.div>
          </div>
        ))}

        {/* Endpoints */}
        <div className="w-3 h-3 rounded-full bg-navy z-10 absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2" />
        <div className="w-3 h-3 rounded-full bg-navy z-10 absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2" />
      </div>
    </div>
  );
}
