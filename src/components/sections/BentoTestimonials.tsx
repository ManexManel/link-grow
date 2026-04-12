import { motion } from 'framer-motion';
import { TrendingUp, Target, BarChart3, Rocket } from 'lucide-react';

const RESULTS = [
  {
    label: "Performance B2B",
    value: "155k€",
    detail: "ROI médian généré via l'optimisation des flux d'intention (AEO) dès les 90 premiers jours.",
    size: "large",
    icon: <TrendingUp className="w-8 h-8 text-brand-blue" />,
    color: "from-blue-600/20 to-transparent"
  },
  {
    label: "Accélération",
    value: "+4000%",
    detail: "Croissance du CA annuel enregistrée par l'un de nos partenaires après migration complète vers notre Growth Engine.",
    size: "medium",
    icon: <Target className="w-8 h-8 text-brand-blue" />,
    color: "from-indigo-600/20 to-transparent"
  },
  {
    label: "Impact Direct",
    value: "1M€+",
    detail: "Volume d'affaires total généré en 12 mois pour un client unique spécialisé en SaaS B2B.",
    size: "small",
    icon: <BarChart3 className="w-8 h-8 text-brand-blue" />,
    color: "from-blue-500/20 to-transparent"
  },
  {
    label: "Velocity Marketing",
    value: "×10",
    detail: "Multiplication de la vélocité du pipeline de vente grâce à l'automatisation du nurturing.",
    size: "medium",
    icon: <Rocket className="w-8 h-8 text-brand-blue" />,
    color: "from-cyan-600/20 to-transparent"
  }
];

export const BentoTestimonials = () => {
  return (
    <section className="py-24 px-4 md:px-12 bg-transparent relative z-10" id="résultats">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/60 text-[10px] uppercase tracking-[0.25em] mb-6 font-display">
            Preuves de Performance
          </div>
          <h2 className="text-4xl md:text-6xl font-display mb-4 text-white">
            Des chiffres auditables. <br/><span className="text-brand-blue italic font-light">Pas de jargon.</span>
          </h2>
          <p className="text-white/40 font-light text-base md:text-lg max-w-xl">
            Nous ne vendons pas du trafic, nous vendons des rendez-vous qualifiés. Voici les résultats concrets de notre ingénierie de conversion.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[280px]">
          {RESULTS.map((r, i) => (
            <motion.div
              key={r.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              className={`glass-card p-0 flex flex-col group overflow-hidden border-white/5 bg-white/[0.015] hover:border-brand-blue/30 transition-all duration-500 ${
                r.size === 'large' ? 'md:col-span-2 md:row-span-2' : ''
              } ${r.size === 'medium' ? 'md:col-span-2' : ''}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${r.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              
              <div className="p-10 flex flex-col h-full relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-brand-blue/30 group-hover:bg-brand-blue/10 transition-all duration-500">
                    {r.icon}
                  </div>
                  <div className="text-[10px] text-white/20 uppercase tracking-[0.3em] font-display">{r.label}</div>
                </div>
                
                <div className="mt-auto">
                  <div className={`font-display text-white mb-2 leading-none cursor-default ${
                    r.size === 'large' ? 'text-7xl md:text-[8rem]' : 'text-5xl md:text-6xl'
                  }`}>
                    {r.value}
                  </div>
                  <p className="text-white/40 font-light text-sm md:text-base leading-relaxed max-w-[320px]">
                    {r.detail}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           className="mt-12 flex justify-center"
        >
          <div className="px-6 py-3 rounded-xl border border-blue-500/10 bg-blue-500/5 text-[10px] text-brand-blue-light uppercase tracking-[0.2em] font-display">
            Note : Résultats basés sur des audits HubSpot & Stripe certifiés.
          </div>
        </motion.div>
      </div>
    </section>
  );
};
