import { motion } from 'framer-motion';
import { X, Check, ArrowRight } from 'lucide-react';

const FEATURES = [
  { label: "Approche", old: "Publicités intrusives et ignorées.", new: "Attraction via contenu à forte valeur (SEO, Blog).", highlight: true },
  { label: "Acquisition", old: "Génération de leads à froid (Cold Calling).", new: "Génération de leads qualifiés (Warm Leads).", highlight: true },
  { label: "Stratégie", old: "ROI difficilement mesurable.", new: "Automatisation et fidélisation mesurables.", highlight: false },
];

export const ComparisonSection = () => {
  return (
    <section className="py-24 md:py-32 px-6 md:px-16 bg-black relative" id="comparaison">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-6xl font-display mb-6 text-white">
            Outbound vs <br/>
            <span className="text-brand-blue italic font-light">Inbound Marketing.</span>
          </h2>
          <p className="text-white/30 font-light text-lg">La différence entre pourchasser l'attention et générer de la confiance d'expert.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-px bg-white/5 border border-white/5 rounded-[3rem] overflow-hidden">
          {/* OLD WAY */}
          <div className="bg-dark-bg p-8 md:p-16 relative group">
            <div className="flex items-center gap-4 mb-12">
               <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                  <X className="w-6 h-6" />
               </div>
               <h3 className="text-2xl font-display text-white/60">L'ancienne méthode (Outbound)</h3>
            </div>
            
            <div className="space-y-8">
              {FEATURES.map((f, i) => (
                <div key={i} className="flex justify-between items-center py-4 border-b border-white/5 opacity-40">
                  <span className="text-sm font-light text-white/60">{f.label}</span>
                  <span className="text-sm font-display text-red-400/60">{f.old}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-16 p-8 rounded-2xl bg-white/[0.02] border border-white/5 italic text-white/30 text-sm leading-relaxed">
              "Des budgets publicitaires gaspillés à interrompre des prospects qui n'ont rien demandé."
            </div>
          </div>

          {/* NEW WAY */}
          <div className="bg-brand-blue/5 p-8 md:p-16 relative group overflow-hidden">
            <div className="absolute top-0 right-0 p-8">
               <div className="px-4 py-2 rounded-full bg-brand-blue text-white text-xs uppercase tracking-[0.2em] font-display font-bold">Recommended</div>
            </div>
            
            <div className="flex items-center gap-4 mb-12">
               <div className="w-12 h-12 rounded-full bg-brand-blue/20 flex items-center justify-center text-brand-blue">
                  <Check className="w-6 h-6" />
               </div>
               <h3 className="text-2xl font-display text-white">Méthode Link & Grow (Inbound)</h3>
            </div>

            <div className="space-y-8">
              {FEATURES.map((f, i) => (
                <div key={i} className={`flex justify-between items-center py-4 border-b border-brand-blue/10 ${f.highlight ? 'opacity-100' : 'opacity-60'}`}>
                  <span className="text-sm font-light text-white/80">{f.label}</span>
                  <span className={`text-sm font-display ${f.highlight ? 'text-brand-blue text-lg' : 'text-white'}`}>{f.new}</span>
                </div>
              ))}
            </div>

            <div className="mt-16 p-8 rounded-2xl bg-brand-blue/10 border border-brand-blue/20 flex flex-col gap-6">
              <p className="text-white text-base font-light leading-relaxed">
                <span className="text-brand-blue font-bold">Le résultat :</span> Des prospects qualifiés qui vous recherchent activement parce que vous avez déjà résolu une partie de leurs problèmes.
              </p>
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-modal'))}
                className="flex items-center gap-3 text-xs uppercase tracking-widest text-brand-blue font-bold group/btn"
              >
                Déployer l'Inbound <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
