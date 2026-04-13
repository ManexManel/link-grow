import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Search, PenTool, Rocket } from 'lucide-react';

const STEPS = [
  {
    icon: <Search className="w-6 h-6" />,
    title: "Stratégie Inbound",
    time: "H+0",
    desc: "Analyse de votre écosystème et identification des opportunités de revenus.",
    color: "from-blue-600 to-blue-400"
  },
  {
    icon: <PenTool className="w-6 h-6" />,
    title: "Build & Architecture",
    time: "H+24",
    desc: "Déploiement de votre infrastructure d'acquisition : design premium et copywriting haute performance.",
    color: "from-blue-500 to-indigo-500"
  },
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "Launch & Optimization",
    time: "H+72",
    desc: "Mise en ligne de votre système prédictif et calibration en temps réel des flux d'acquisition.",
    color: "from-indigo-600 to-purple-600"
  }
];

export const ProcessSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-32 px-6 md:px-16 relative overflow-hidden bg-dark-bg/50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
          
          {/* Left: Sticky Content */}
          <div className="md:w-1/3 md:sticky md:top-32 h-fit">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/60 text-xs uppercase tracking-[0.25em] mb-6">
                Le Processus
              </div>
              <h2 className="text-4xl md:text-5xl font-display leading-tight mb-6">
                Zéro friction.<br />
                <span className="text-brand-blue italic font-light font-display">Vitesse maximale.</span>
              </h2>
              <p className="text-white/50 font-light leading-relaxed max-w-sm">
                Nous ne facturons pas à l'heure, mais au résultat. Notre méthodologie propriétaire nous permet de livrer votre infrastructure d'acquisition en un temps record.
              </p>
            </motion.div>
          </div>

          {/* Right: Steps with Progress Line */}
          <div className="md:w-2/3 relative pl-8 md:pl-0">
            {/* The vertical line */}
            <div className="absolute left-[11px] md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2 hidden md:block" />
            <motion.div 
               style={{ height }}
               className="absolute left-[11px] md:left-1/2 top-0 w-[2px] bg-brand-blue -translate-x-1/2 hidden md:block shadow-[0_0_15px_rgba(0,71,204,0.5)]"
            />

            <div className="space-y-24 md:space-y-32">
              {STEPS.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-16 relative`}
                >
                  {/* Circle Indicator on line */}
                  <div className="absolute left-[-29px] md:left-1/2 top-0 w-6 h-6 rounded-full bg-dark-bg border-2 border-white/20 -translate-x-1/2 z-10 hidden md:flex items-center justify-center">
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      className="w-2 h-2 rounded-full bg-brand-blue"
                    />
                  </div>

                  {/* Step Card */}
                  <div className={`w-full md:w-[45%] ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br ${step.color} p-0.5 mb-6 ${i % 2 === 0 ? 'md:ml-auto' : ''}`}>
                      <div className="w-full h-full rounded-2xl bg-dark-bg flex items-center justify-center text-white">
                        {step.icon}
                      </div>
                    </div>
                    <div className="text-brand-blue-light font-display text-[11px] uppercase tracking-widest mb-2">{step.time}</div>
                    <h3 className="text-xl font-display mb-6 line-clamp-2 overflow-hidden" title={step.title}>{step.title}</h3>
                    <p className="text-base text-white/40 font-light mb-8 leading-relaxed line-clamp-3 overflow-hidden" title={step.desc}>
                      {step.desc}
                    </p>
                  </div>

                  {/* Empty spacer for the other side on desktop */}
                  <div className="hidden md:block md:w-[45%]" />
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
