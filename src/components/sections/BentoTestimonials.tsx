import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';


const RESULTS = [
  {
    label: "Responsable Marketing, TryIt",
    value: "+280%",
    detail: "« Link & Grow a transformé notre présence digitale. Nos leads ont augmenté de +280% en 6 mois. »",
    size: "large",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=faces",
    color: "from-blue-600/20 to-transparent"
  },
  {
    label: "Directeur Commercial, DS Private",
    value: "Résultats",
    detail: "« Une équipe réactive, des résultats concrets. Nous recommandons sans hésitation. »",
    size: "medium",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=faces",
    color: "from-indigo-600/20 to-transparent"
  },
  {
    label: "CEO, Uphill",
    value: "Croissance",
    detail: "« La méthode Inbound de Link & Grow nous a permis d'atteindre nos objectifs de croissance bien avant le délai prévu. »",
    size: "medium",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=faces",
    color: "from-cyan-600/20 to-transparent"
  }
];

export const BentoTestimonials = () => {
  return (
    <section className="py-24 px-4 md:px-12 bg-transparent relative z-10" id="resultats">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/60 text-xs uppercase tracking-[0.25em] mb-6 font-display">
            Témoignages Clients
          </div>
          <h2 className="text-4xl md:text-6xl font-display mb-4 text-white">
            Nos clients parlent <br/><span className="text-brand-blue italic font-light">de leurs résultats.</span>
          </h2>
          <p className="text-white/40 font-light text-base md:text-lg max-w-xl">
            Nous accompagnons nos clients sur la durée pour générer une croissance mesurable et garantie.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[280px]" style={{ perspective: 1200 }}>
          {RESULTS.map((r, i) => {
            const x = useMotionValue(0.5);
            const y = useMotionValue(0.5);
            const rotateX = useSpring(useTransform(y, [0, 1], [5, -5]), { stiffness: 300, damping: 20 });
            const rotateY = useSpring(useTransform(x, [0, 1], [-5, 5]), { stiffness: 300, damping: 20 });

            return (
              <motion.div
                key={r.label}
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  x.set((e.clientX - rect.left) / rect.width);
                  y.set((e.clientY - rect.top) / rect.height);
                }}
                onPointerLeave={() => { x.set(0.5); y.set(0.5); }}
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
                className={`glass-card p-0 flex flex-col group overflow-hidden h-full border-white/10 bg-white/[0.015] hover:border-brand-blue/30 transition-colors duration-500 ${
                  r.size === 'large' ? 'md:col-span-2 md:row-span-2' : ''
                } ${r.size === 'medium' ? 'md:col-span-2' : ''}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${r.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-3xl`} />
                
                <div style={{ transform: "translateZ(30px)" }} className="p-6 md:p-8 flex flex-col h-full relative z-10 pointer-events-none">
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-16 h-16 rounded-full overflow-hidden bg-white/5 shrink-0 flex items-center justify-center border border-white/10 group-hover:border-brand-blue/30 group-hover:bg-brand-blue/10 transition-all duration-500">
                      <img src={r.image} alt={r.label} className="w-full h-full object-cover" />
                    </div>
                    <div className="text-xs text-white/20 uppercase tracking-[0.3em] font-display truncate" title={r.label}>{r.label}</div>
                  </div>
                  
                  <div className="mt-auto min-w-0">
                    <div className="flex gap-1 mb-4 flex-wrap">
                      {[1, 2, 3, 4, 5].map((_, idx) => (
                        <motion.span
                          key={idx}
                          className="text-brand-blue text-sm"
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: (i * 0.1) + (idx * 0.05) + 0.3, type: "spring" }}
                        >
                          ★
                        </motion.span>
                      ))}
                    </div>
                    <div className={`font-display text-white mb-2 leading-none cursor-default truncate ${
                      r.size === 'large' ? 'text-7xl md:text-[8rem]' : 'text-5xl md:text-6xl'
                    }`} title={r.value}>
                      {r.value}
                    </div>
                    <p className="text-white/40 font-light text-sm md:text-base leading-relaxed max-w-[320px] line-clamp-3 text-ellipsis overflow-hidden" title={r.detail}>
                      {r.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           className="mt-12 flex justify-center"
        >
          <div className="px-6 py-3 rounded-xl border border-blue-500/10 bg-blue-500/5 text-xs text-brand-blue-light uppercase tracking-[0.2em] font-display">
            Note : Résultats basés sur notre portfolio client certifié.
          </div>
        </motion.div>
      </div>
    </section>
  );
};
