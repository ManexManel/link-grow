import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles, Target, Zap, RefreshCw, Megaphone, Coins, Wallet, Landmark, Rocket, Flame, TrendingUp, Leaf } from 'lucide-react';

const QUESTIONS = [
  {
    id: 1,
    title: 'Quel est votre défi principal ?',
    subtitle: 'Sélectionnez la priorité absolue de votre cycle de vente actuel.',
    options: [
      { id: 'leads', icon: <Target className="w-6 h-6" />, label: 'Acquisition de leads', desc: 'Générer un volume qualifié' },
      { id: 'convert', icon: <Zap className="w-6 h-6" />, label: 'Taux de conversion', desc: 'Transformer les prospects en clients' },
      { id: 'retain', icon: <RefreshCw className="w-6 h-6" />, label: 'Rétention & LTV', desc: 'Maximiser la valeur par client' },
      { id: 'brand', icon: <Megaphone className="w-6 h-6" />, label: 'Autorité & Visibilité', desc: 'Dominer le marché cible' }
    ]
  },
  {
    id: 2,
    title: 'Quel est votre budget mensuel alloué ?',
    subtitle: 'Cette donnée nous permet d\'ajuster précisément l\'architecture du plan.',
    options: [
      { id: '500', icon: <Coins className="w-6 h-6" />, label: 'Moins de 1 000 €', desc: 'Phase de test', mult: 2.5 },
      { id: '2000', icon: <Wallet className="w-6 h-6" />, label: '1 000 € — 3 000 €', desc: 'Croissance modérée', mult: 3.2 },
      { id: '5000', icon: <Landmark className="w-6 h-6" />, label: '3 000 € — 10 000 €', desc: 'Scale agressif', mult: 4.1 },
      { id: '10000', icon: <Rocket className="w-6 h-6" />, label: '10 000 € et plus', desc: 'Domination du secteur', mult: 5.5 }
    ]
  },
  {
    id: 3,
    title: 'Quelle est votre fenêtre de résultats attendue ?',
    subtitle: 'Pour déterminer la vélocité et l\'agressivité de la stratégie.',
    options: [
      { id: '30', icon: <Flame className="w-6 h-6" />, label: 'Cycle court (30 jours)', desc: 'Impact immédiat' },
      { id: '90', icon: <TrendingUp className="w-6 h-6" />, label: 'Cycle moyen (Trimestre)', desc: 'Fondations solides' },
      { id: '180', icon: <Leaf className="w-6 h-6" />, label: 'Long terme (6+ mois)', desc: 'Pérennité & organique' }
    ]
  }
];

export const InteractiveQualifier = () => {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSelect = (qId: number, opt: any) => {
    setAnswers(prev => ({ ...prev, [qId]: opt }));
    setTimeout(() => {
      if (step < 4) setStep(step + 1);
    }, 450);
  };

  const calculateROI = () => {
    const budgetRaw = answers[2]?.id || '500';
    const budgets: Record<string, number> = { '500': 1000, '2000': 2500, '5000': 6000, '10000': 15000 };
    const budget = budgets[budgetRaw];
    const mult = answers[2]?.mult || 2.5;
    const months = answers[3]?.id === '30' ? 3 : answers[3]?.id === '90' ? 6 : 12;
    
    return {
      roi: mult.toFixed(1),
      projected: Math.round(budget * mult * months).toLocaleString('fr-FR'),
      months
    };
  };

  const currentQ = QUESTIONS.find(q => q.id === step);
  const progress = ((step - 1) / 3) * 100;

  return (
    <section className="py-24 px-4 md:px-12 bg-transparent relative overflow-hidden" id="contact">
      <div className="absolute top-0 right-0 w-full h-[800px] bg-brand-blue/5 blur-[200px] rounded-full pointer-events-none mix-blend-screen" />
      
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 relative z-10"
      >
        
        {/* Left: Copy & Context */}
        <div className="flex-1 space-y-8 lg:pr-12 lg:border-r border-white/5">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-blue/20 bg-brand-blue/5 text-brand-blue-light text-[10px] uppercase tracking-[0.25em]">
            <Sparkles className="w-3 h-3" /> Étude Stratégique
          </div>
          
          <h2 className="text-4xl md:text-5xl font-display leading-[1.1] tracking-tight">
            Prêt à transformer votre <br/><span className="text-brand-blue italic font-light">acquisition ?</span>
          </h2>
          
          <p className="text-white/40 text-base md:text-lg font-light leading-relaxed">
            Évaluez votre potentiel de rendez-vous en 1 minute. 
            Nos experts analyseront vos réponses pour modéliser votre futur pipeline de vente.
          </p>

          <ul className="space-y-4 pt-4">
            {[
              'Diagnostic stratégique personnalisé', 
              'Projection de revenus basée sur vos données', 
              'Audit des fuites de votre site actuel'
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-white/40 text-sm font-light">
                <div className="w-5 h-5 rounded-full bg-brand-blue/10 flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-brand-blue" />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Interactive Qualifier */}
        <div className="flex-1 w-full max-w-xl">
          <div className="glass-card h-full relative overflow-hidden flex flex-col min-h-[520px] bg-white/[0.02] border-white/5 shadow-none pb-0">
            
            {/* Progress Liquid Line */}
            {!isSuccess && (
              <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
                <motion.div 
                  className="h-full bg-brand-blue shadow-[0_0_20px_rgba(45,104,255,0.7)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: "circOut" }}
                />
              </div>
            )}

            <AnimatePresence mode="wait">
              {/* Question View */}
              {step <= 3 && currentQ && !isSuccess && (
                <motion.div 
                  key={`step-${step}`}
                  initial={{ opacity: 0, x: 20, filter: 'blur(5px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: -20, filter: 'blur(5px)' }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="flex flex-col h-full py-8"
                >
                  <p className="text-[10px] uppercase tracking-[0.2em] text-brand-blue-light font-display mb-4">Étape {step} sur 3</p>
                  <h3 className="text-xl md:text-2xl font-display mb-2 text-white/90">{currentQ.title}</h3>
                  <p className="text-sm text-white/40 mb-8 font-light">{currentQ.subtitle}</p>

                  <div className="grid sm:grid-cols-2 gap-3 mt-auto">
                    {currentQ.options.map(opt => {
                      const isSelected = answers[step]?.id === opt.id;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => handleSelect(step, opt)}
                          className={`text-left p-4 rounded-xl border transition-all duration-300 group ${
                            isSelected 
                              ? 'bg-brand-blue/10 border-brand-blue shadow-[0_0_30px_rgba(45,104,255,0.15)]' 
                              : 'bg-white/5 border-white/5 hover:border-white/20 hover:bg-white/10'
                          }`}
                        >
                          <div className={`mb-3 transition-colors ${isSelected ? 'text-brand-blue' : 'text-white/40 group-hover:text-white/80'}`}>
                            {opt.icon}
                          </div>
                          <div className="font-display text-sm mb-1 text-white/90">{opt.label}</div>
                          <div className="text-xs text-white/40 font-light">{opt.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Form & ROI View */}
              {step === 4 && !isSuccess && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="flex flex-col h-full py-8"
                >
                  <div className="bg-gradient-to-br from-brand-blue/20 to-transparent border border-brand-blue/30 p-6 flex flex-col md:flex-row items-start md:items-center justify-between rounded-xl mb-8 relative overflow-hidden backdrop-blur-md">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-brand-blue-light font-display mb-2">Impact Projeté</p>
                      <div className="text-3xl font-display text-white mb-1">{calculateROI().roi}× ROI</div>
                      <p className="text-xs text-white/60 font-light">
                        Estimation : <span className="text-white/90 font-medium">{calculateROI().projected}€</span> générés en {calculateROI().months} mois
                      </p>
                    </div>
                    <div className="hidden md:flex w-12 h-12 rounded-full border border-brand-blue/30 items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-brand-blue-light" />
                    </div>
                  </div>

                  <h3 className="text-lg font-display mb-4 text-white/90">Où devons-nous envoyer l'audit détaillé ?</h3>
                  
                  <form className="space-y-4 mt-auto" onSubmit={(e) => { e.preventDefault(); setIsSuccess(true); }}>
                    <div>
                      <input type="text" required placeholder="Prénom Nom" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-blue/50 transition-colors placeholder:text-white/30 text-white" />
                    </div>
                    <div>
                      <input type="email" required placeholder="Email professionnel" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-blue/50 transition-colors placeholder:text-white/30 text-white" />
                    </div>
                    <button type="submit" className="w-full bg-white text-black rounded-lg px-4 py-4 font-display uppercase tracking-widest text-[11px] font-bold flex items-center justify-center gap-2 hover:bg-brand-blue hover:text-white transition-all mt-2">
                      Déverrouiller le plan <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </motion.div>
              )}

              {/* Success Ceremony */}
              {isSuccess && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="flex flex-col items-center justify-center text-center h-full py-12"
                >
                  <motion.div 
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', damping: 12, delay: 0.2 }}
                    className="w-16 h-16 bg-brand-blue/10 border border-brand-blue/30 text-brand-blue-light rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(45,104,255,0.2)]"
                  >
                    <CheckCircle2 className="w-8 h-8" />
                  </motion.div>
                  <h3 className="text-2xl font-display mb-3">Diagnostic initialisé</h3>
                  <p className="text-white/50 font-light px-4 text-sm leading-relaxed max-w-sm">
                    L'algorithme analyse vos entrées. Un expert stratège finalisera la modélisation et vous contactera sous 24 heures.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
