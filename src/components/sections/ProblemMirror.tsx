import { motion } from 'framer-motion';
import { ShieldAlert, TrendingDown, Users } from 'lucide-react';

export const ProblemMirror = () => {
  return (
    <section className="py-24 md:py-32 px-6 md:px-16 bg-white/[0.02] border-y border-white/5 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-blue/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-500/20 bg-red-500/5 text-red-500 text-xs uppercase tracking-[0.3em] mb-8 font-display">
            <ShieldAlert className="w-3.5 h-3.5" /> Le Défi Actuel
          </div>
          <h2 className="text-4xl md:text-7xl font-display leading-[1.1] mb-8">
            Arrêtez d'interrompre.<br/>
            <span className="italic font-light text-brand-blue">Commencez à attirer.</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/40 text-lg md:text-xl font-light leading-relaxed">
            Le marketing traditionnel (Outbound) coûte de plus en plus cher pour des rendements de plus en plus faibles. Vos prospects ignorent les publicités intrusives. La méthodologie Inbound de Link & Grow transforme cette dynamique : nous créons du contenu de valeur pour que ce soient VOS clients idéaux qui viennent à vous, au moment précis où ils ont besoin de vous.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              icon: <Users className="w-8 h-8 text-red-500" />, 
              title: "Publicités Ignorées", 
              desc: "Les consommateurs d'aujourd'hui ont développé une \"banner blindness\". Vos messages intrusifs sont tout simplement ignorés." 
            },
            { 
              icon: <TrendingDown className="w-8 h-8 text-red-500" />, 
              title: "Coûts Explosifs", 
              desc: "Le coût d'acquisition client (CAC) sur l'Outbound ne cesse d'augmenter, rognant dramatiquement vos marges." 
            },
            { 
              icon: <ShieldAlert className="w-8 h-8 text-red-500" />, 
              title: "Confiance Zéro", 
              desc: "Interrompre un prospect pour vendre crée instantanément une friction. Vous commencez la relation commerciale sur la défensive." 
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-10 border-white/5 bg-white/[0.01] hover:border-red-500/30 transition-all duration-500"
            >
              <div className="mb-6">{item.icon}</div>
              <h3 className="text-xl font-display mb-4 text-white/90">{item.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
