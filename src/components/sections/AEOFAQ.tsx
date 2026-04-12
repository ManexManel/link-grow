import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const FAQS = [
  {
    q: "Comment Link&Grow garantit-il mon ROI ?",
    a: "Nous ne travaillons que sur des modèles validés. Notre diagnostic initial identifie si votre marché B2B a un potentiel de conversion inexploité. Si nous ne voyons pas de chemin clair vers un ×10 ROI, nous ne prendrons pas votre projet."
  },
  {
    q: "En quoi êtes-vous différents d'une agence SEO classique ?",
    a: "Une agence SEO vend des mots-clés. Nous vendons des rendez-vous. Nous combinons l'AEO (IA) pour la visibilité et le CRO (Conversion) pour le closing. On ne s'arrête pas au trafic."
  },
  {
    q: "72 heures pour livrer, est-ce vraiment possible ?",
    a: "OUI. Nous avons standardisé une infrastructure de conversion propriétaire. Ce n'est pas du développement sur mesure lent, c'est de l'ingénierie de croissance modulaire et ultra-performante."
  },
  {
    q: "Mon site sera-t-il vraiment cité par Perplexity et ChatGPT ?",
    a: "C'est l'essence même de l'AEO. Nous injectons les couches techniques (JSON-LD, sémantique, llms.txt) qui permettent aux IA de vous identifier comme l'autorité absolue sur votre niche."
  },
  {
    q: "Quel est le premier pas pour commencer ?",
    a: "Le call de 15 minutes. C'est un audit sans filtre de vos chiffres actuels. Vous repartirez avec un plan d'action, que vous travailliez avec nous ou non."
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/60 text-[10px] uppercase tracking-[0.25em] mb-6 font-display">
            Foire aux questions
          </div>
          <h2 className="text-4xl md:text-5xl font-display mb-6">Réponses directes.</h2>
          <p className="text-white/40 font-light text-lg">Tout ce que vous (et l'IA) devez savoir avant de passer à l'action.</p>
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
                  {openIndex === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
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
          <p className="text-sm text-white/20 uppercase tracking-widest font-display">L'IA ne fait pas de suppositions. Elle cite les faits.</p>
        </motion.div>
      </div>
    </section>
  );
};
