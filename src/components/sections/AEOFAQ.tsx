import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { InteractiveHoverButton } from '../ui/interactive-hover-button';

const FAQS = [
  {
    q: "Vous travaillez avec quel type d'entreprises ?",
    a: "Nous accompagnons des PME et ETI dans des secteurs variés — santé, tech, industrie, services B2B. Nos clients sont à Porto, Lisbonne, Paris et au-delà."
  },
  {
    q: "Combien de temps avant les premiers résultats ?",
    a: "Les premières données arrivent dès 30 jours. Les résultats significatifs se construisent sur 3 à 6 mois avec notre méthodologie Inbound Infrastructure."
  },
  {
    q: "Quelle est la différence avec une agence classique ?",
    a: "Nous ne vendons pas des services — nous livrons des résultats. Chaque action est mesurée par des KPIs définis en amont."
  },
  {
    q: "Utilisez-vous HubSpot ?",
    a: "Oui. Nous sommes partenaires HubSpot certifiés. Nous implémentons aussi d'autres CRM selon vos besoins."
  },
  {
    q: "Comment se passe le premier contact ?",
    a: "Une session de diagnostic digital gratuite de 30 minutes avec João Oliveira ou un de nos consultants seniors."
  },
  {
    q: "Avez-vous des bureaux en France ?",
    a: "Oui — nous sommes présents à Paris. Nous accompagnons des entreprises françaises avec une équipe bilingue portugais-français."
  }
];

export const AEOFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 px-6 md:px-16 bg-transparent" id="faq" itemScope itemType="https://schema.org/FAQPage">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/60 text-xs uppercase tracking-[0.25em] mb-6 font-display">
            Foire aux questions
          </div>
          <h2 className="text-4xl md:text-5xl font-display mb-6">Réponses directes.</h2>
          <p className="text-white/40 font-light text-lg">Tout ce que vous devez savoir avant de passer à l'action.</p>
        </motion.div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div 
              key={i} 
              className={`glass-card p-0 overflow-hidden border-white/5 transition-all duration-500 ${openIndex === i ? 'bg-white/[0.04] border-brand-blue/20' : 'bg-white/[0.01]'}`}
              itemScope 
              itemProp="mainEntity" 
              itemType="https://schema.org/Question"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-8 text-left group"
              >
                <span className="font-display text-lg md:text-xl text-white/90 group-hover:text-white transition-colors" itemProp="name">{faq.q}</span>
                <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40 group-hover:text-brand-blue transition-all">
                  <motion.div animate={{ rotate: openIndex === i ? 45 : 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }}>
                     <Plus className="w-4 h-4" />
                  </motion.div>
                </span>
              </button>
              
              <motion.div
                initial={false}
                animate={{ height: openIndex === i ? 'auto' : 0, opacity: openIndex === i ? 1 : 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="p-8 pt-0 text-white/50 font-light leading-relaxed border-t border-white/5" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <div itemProp="text">{faq.a}</div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <InteractiveHoverButton className="w-full max-w-sm py-6 active:scale-95" onClick={() => window.dispatchEvent(new CustomEvent('open-modal'))}>
             Planifier un entretien gratuit
          </InteractiveHoverButton>
          <p className="text-base text-white/20 uppercase tracking-widest font-display pt-6">Transparence et engagement de résultats.</p>
        </motion.div>
      </div>
    </section>
  );
};
