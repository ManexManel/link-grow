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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-500/20 bg-red-500/5 text-red-500 text-[10px] uppercase tracking-[0.3em] mb-8 font-display">
            <ShieldAlert className="w-3.5 h-3.5" /> Le Diagnostic Réel
          </div>
          <h2 className="text-4xl md:text-7xl font-display leading-[1.1] mb-8">
            Votre site est un <br/>
            <span className="italic font-light text-brand-blue">tunnel percé.</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/40 text-lg md:text-xl font-light leading-relaxed">
            Vous dépensez des milliers d'euros en SEO, Ads et contenu. Le trafic arrive. 
            Mais le silence radio de votre boîte mail est assourdissant. Votre site actuel les fait fuir.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              icon: <Users className="w-8 h-8 text-red-500" />, 
              title: "Visiteurs Fantômes", 
              desc: "Ils arrivent, ils lisent, ils repartent. Sans laisser de trace. Votre site ne sait pas capturer l'intention." 
            },
            { 
              icon: <TrendingDown className="w-8 h-8 text-red-500" />, 
              title: "ROI Négatif", 
              desc: "Chaque euro investi en acquisition est gaspillé si votre infrastructure de conversion n'est pas calibrée." 
            },
            { 
              icon: <ShieldAlert className="w-8 h-8 text-red-500" />, 
              title: "Obscurité IA", 
              desc: "ChatGPT et Perplexity ne trouvent aucune donnée structurée à citer. Vous n'existez pas dans le futur du web." 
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
