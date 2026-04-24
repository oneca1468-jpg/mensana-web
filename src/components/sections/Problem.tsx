'use client';

import { motion, useInView, useMotionValue, useTransform, animate, MotionConfig } from 'framer-motion';
import { useEffect, useRef } from 'react';

function AnimatedCounter({ value, prefix = "", suffix = "" }: { value: number, prefix?: string, suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const display = useTransform(rounded, (latest) => `${prefix}${latest}${suffix}`);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration: 1.5, ease: "easeOut" });
      return controls.stop;
    }
  }, [isInView, count, value]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

export default function Problem() {
  const containerRef = useRef(null);
  
  const timelineEvents = [
    { day: 2, label: "Dia 2", event: "Discussão com mãe, 21h", x: "15%" },
    { day: 4, label: "Dia 4", event: "Crise às 3 da manhã", x: "30%" },
    { day: 7, label: "Dia 7", event: "Boa notícia no trabalho", x: "50%" },
    { day: 9, label: "Dia 9", event: "Domingo na cama até às 14h", x: "70%" },
    { day: 12, label: "Dia 12", event: "Não sabe porquê, chora no autocarro", x: "85%" },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <section className="w-full bg-white py-24 md:py-32 overflow-hidden">
      {/* CAMADA 1 — Quote-opener */}
      <div className="max-w-5xl mx-auto px-6 md:px-8 mb-20 md:mb-24 flex flex-col items-start" ref={containerRef}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center rounded-full px-3 py-1 text-[13px] font-medium bg-teal/10 text-teal-700 mb-8"
        >
          O problema
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="font-serif italic text-navy text-[48px] md:text-[72px] lg:text-[88px] leading-[1.1] tracking-[-0.02em] max-w-4xl"
        >
          Há 40 anos os hospitais informatizaram-se. Os consultórios continuam em <span className="text-teal-600">caderno e Excel</span>.
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-sans text-[13px] text-gray-warm italic mt-8"
        >
          — Observação recorrente em psicólogos clínicos portugueses, 2024-2025
        </motion.p>
      </div>

      {/* CAMADA 2 — Visualização do gap (Desktop) */}
      <div className="hidden md:block max-w-5xl mx-auto px-6 md:px-8 mb-24" aria-label="Timeline ilustrativa: entre sessões passam 7 a 14 dias em que o paciente vive eventos que não chegam à consulta seguinte">
        <div className="relative w-full h-[180px]">
          {/* Label de contexto em cima no centro */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 1 }}
            className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center w-full max-w-xs"
          >
            <span className="font-sans text-[14px] italic text-navy text-center bg-white px-4 relative z-10">
              7–14 dias · tudo isto é o que o caderno não vê
            </span>
            <div className="w-[80%] h-4 border-t border-l border-r border-stone-300 rounded-t-lg -mt-2 opacity-50"></div>
          </motion.div>

          <svg width="100%" height="100%" className="absolute inset-0">
            {/* Linha horizontal central */}
            <motion.line 
              x1="0%" y1="60%" x2="100%" y2="60%" 
              stroke="#D6D3D1" strokeWidth="1"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
            
            {/* Sessão A */}
            <g>
              <motion.circle 
                cx="0%" cy="60%" r="6" fill="#0D9488"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 1.2 }}
              />
              <motion.text 
                x="0%" y="45%" fill="#0B2E4F" fontSize="13" fontWeight="500" textAnchor="start" fontFamily="Inter"
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.2 }}
              >Sessão A</motion.text>
              <motion.text 
                x="0%" y="75%" fill="#78716C" fontSize="12" textAnchor="start" fontFamily="Inter"
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.2 }}
              >Segunda, 10h00</motion.text>
            </g>

            {/* Sessão B */}
            <g>
              <motion.circle 
                cx="100%" cy="60%" r="6" fill="#0D9488"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 1.2 }}
              />
              <motion.text 
                x="100%" y="45%" fill="#0B2E4F" fontSize="13" fontWeight="500" textAnchor="end" fontFamily="Inter"
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.2 }}
              >Sessão B</motion.text>
              <motion.text 
                x="100%" y="75%" fill="#78716C" fontSize="12" textAnchor="end" fontFamily="Inter"
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.2 }}
              >Segunda seguinte, 10h00</motion.text>
            </g>

            {/* Micro annotations */}
            {timelineEvents.map((evt, idx) => (
              <g key={idx}>
                <motion.line 
                  x1={evt.x} y1="56%" x2={evt.x} y2="64%" 
                  stroke="#78716C" strokeWidth="1"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 1.5 + (idx * 0.08) }}
                />
                <motion.text 
                  x={evt.x} y="40%" fill="#78716C" fontSize="11" fontStyle="italic" textAnchor="middle" fontFamily="Inter"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 1.5 + (idx * 0.08) }}
                >
                  {evt.label} · {evt.event}
                </motion.text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* CAMADA 2 — Visualização do gap (Mobile) */}
      <div className="md:hidden max-w-5xl mx-auto w-full px-6 mb-20">
        <div className="flex flex-col gap-6 relative before:absolute before:inset-y-0 before:left-[11px] before:w-[1px] before:bg-stone-300">
          <div className="relative pl-8">
            <div className="absolute left-0 top-1.5 w-[23px] h-[23px] rounded-full bg-teal-600 border-4 border-white shadow-sm z-10 flex items-center justify-center"></div>
            <p className="font-sans text-[13px] font-medium text-navy">Sessão A</p>
            <p className="font-sans text-[12px] text-gray-warm">Segunda, 10h00</p>
          </div>
          
          <div className="flex flex-col gap-4 pl-8 py-2">
            <p className="font-sans text-[12px] italic text-navy bg-stone-50 w-fit px-3 py-1 rounded-full border border-stone-200">
              7–14 dias o caderno não vê:
            </p>
            {timelineEvents.map((evt, idx) => (
              <div key={idx} className="flex flex-col relative">
                <div className="absolute -left-[22px] top-2.5 w-[6px] h-[1px] bg-stone-400"></div>
                <span className="font-sans text-[11px] font-medium text-gray-warm">{evt.label}</span>
                <span className="font-sans text-[13px] text-ink">{evt.event}</span>
              </div>
            ))}
          </div>

          <div className="relative pl-8">
            <div className="absolute left-0 top-1.5 w-[23px] h-[23px] rounded-full bg-teal-600 border-4 border-white shadow-sm z-10 flex items-center justify-center"></div>
            <p className="font-sans text-[13px] font-medium text-navy">Sessão B</p>
            <p className="font-sans text-[12px] text-gray-warm">Segunda seguinte, 10h00</p>
          </div>
        </div>
      </div>

      {/* CAMADA 3 — Argumento com dados */}
      <div className="max-w-4xl mx-auto px-6 md:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
          <div className="md:col-span-7 flex flex-col gap-6">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-serif text-[28px] md:text-4xl text-navy leading-tight"
            >
              O paciente esquece. O psicólogo adivinha. A sessão começa às cegas.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-[18px] text-gray-warm leading-[1.6]"
            >
              Entre sessões passam 7 ou 14 dias. O paciente vive. Chora, dorme mal, discute, celebra, entra em crise. Nenhuma dessas coisas entra com ele na próxima consulta — porque já não se lembra de metade, distorce a outra metade, e o psicólogo começa a sessão sem o terreno onde pisa.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-sans text-[18px] text-gray-warm leading-[1.6]"
            >
              O problema não é falta de tecnologia. É que toda a tecnologia para saúde mental foi construída sem psicólogos — apps que substituem terapia, chatbots que dão conselhos, trackers genéricos. O consultório continua em papel.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 bg-cream border-l-4 border-teal-600 rounded-r-lg p-8 flex flex-col"
          >
            <div className="flex flex-col pb-6 border-b border-stone-200">
              <span className="font-serif italic text-[56px] text-teal-600 leading-none mb-2" aria-label="48 porcento do que foi dito na sessão anterior é recordado 24 horas depois">
                <AnimatedCounter value={48} suffix="%" />
              </span>
              <span className="font-sans text-[14px] text-navy font-medium leading-snug mb-1">
                Do que foi dito na sessão anterior é recordado 24h depois.
              </span>
              <span className="font-sans text-[11px] italic text-gray-warm" role="note">
                Safer &amp; Keuler, 2002
              </span>
            </div>

            <div className="flex flex-col py-6 border-b border-stone-200">
              <span className="font-serif italic text-[56px] text-teal-600 leading-none mb-2" aria-label="7 a 14 dias de silêncio clínico entre cada consulta de psicoterapia">
                7–14
              </span>
              <span className="font-sans text-[14px] text-navy font-medium leading-snug mb-1">
                Dias de silêncio clínico entre cada consulta de psicoterapia.
              </span>
              <span className="font-sans text-[11px] italic text-gray-warm" role="note">
                Norma comum em psicoterapia individual
              </span>
            </div>

            <div className="flex flex-col pt-6">
              <span className="font-serif italic text-[56px] text-teal-600 leading-none mb-2" aria-label="Cerca de 8 minutos de cada sessão são usados a recuperar contexto da sessão anterior">
                ~<AnimatedCounter value={8} /> min
              </span>
              <span className="font-sans text-[14px] text-navy font-medium leading-snug mb-1">
                De cada sessão são usados a recuperar contexto da sessão anterior.
              </span>
              <span className="font-sans text-[11px] italic text-gray-warm" role="note">
                {/* TODO: atualizar com valor real das entrevistas de descoberta */}
                Estimativa baseada em entrevistas com psicólogos, 2026
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* CAMADA 4 — Transição */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-4xl mx-auto px-6 md:px-8 py-12 border-t border-stone-200 flex justify-center text-center"
      >
        <p className="font-serif italic text-[22px] text-navy leading-[1.5] max-w-2xl">
          Se o caderno não chega até à próxima sessão, alguma coisa tem de chegar. Algo que respeite exatamente o lugar do psicólogo — nem um centímetro mais.
        </p>
      </motion.div>
    </section>
    </MotionConfig>
  );
}
