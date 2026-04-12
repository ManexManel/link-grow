import { useEffect, useRef } from 'react';
import { AuroraBackground } from './components/ui/AuroraBackground';
import { BentoTestimonials } from './components/sections/BentoTestimonials';
import { InteractiveQualifier } from './components/conversion/InteractiveQualifier';
import { ProcessSection } from './components/sections/ProcessSection';
import { ProblemMirror } from './components/sections/ProblemMirror';
import { ComparisonSection } from './components/sections/ComparisonSection';
import { AEOFAQ } from './components/sections/AEOFAQ';
import { CustomCursor } from './components/ui/CustomCursor';
import { FallingPattern } from './components/ui/falling-pattern';
import { LiquidButton } from './components/ui/liquid-glass-button';
import { SevenSegmentDisplay } from './components/ui/7-segment-number';
import { motion, useScroll, useSpring, useInView } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import Lenis from 'lenis';

const PARTNERS = [
  "HubSpot Solutions Partner",
  "Google Premier Partner",
  "Meta Business Partner",
  "Clutch Top B2B Agency",
  "Awwwards Nominee"
];

const STATS = [
  { value: "155", suffix: "k€", label: "ROI Médian" },
  { value: "4000", suffix: "%", label: "Croissance CA" },
  { value: "1",  suffix: "M€+", label: "Généré par client" },
  { value: "1000", suffix: "%", label: "Ventes B2B" },
];

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  useEffect(() => {
    const lenis = new Lenis({ 
      lerp: 0.08, 
      smoothWheel: true,
      infinite: false,
    });
    function raf(time: number) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="relative z-0 min-h-screen bg-dark-bg selection:bg-brand-blue/30 selection:text-white overflow-x-hidden">
      <CustomCursor />
      <AuroraBackground />

      {/* Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-brand-blue z-[100] origin-left shadow-[0_0_10px_#0047CC]" style={{ scaleX }} />

      {/* Global Noise Overlay */}
      <div 
        className="fixed inset-0 z-50 pointer-events-none opacity-[0.02] mix-blend-overlay"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      ></div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-6 md:px-12 py-8 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm">
        <a href="#" className="font-display text-2xl font-bold tracking-tighter text-white pointer-events-auto">
          link<span className="text-brand-blue">&</span>grow
        </a>
        <div className="flex items-center gap-12 pointer-events-auto">
           <div className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.3em] font-display text-white/40">
            <a href="#résultats" className="hover:text-brand-blue transition-colors">Résultats</a>
            <a href="#contact" className="hover:text-brand-blue transition-colors">Stratégie</a>
          </div>
          <LiquidButton size="sm" className="font-display uppercase tracking-[0.2em] text-[9px] shadow-2xl" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Faire un Audit
          </LiquidButton>
        </div>
      </nav>

      <main>
        {/* HERO SECTION */}
        <section ref={heroRef} className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 pt-32 pb-20 overflow-hidden">
          <div className="max-w-7xl w-full mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              className="inline-flex items-center gap-3 text-brand-blue-light font-display text-[11px] uppercase tracking-[0.4em] mb-10"
            >
              <span className="w-8 h-px bg-brand-blue/60" />
              <span>Marketing B2B Haute Performance</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-7xl lg:text-[7.5rem] font-display font-bold leading-[0.9] tracking-tighter mb-12 text-white max-w-6xl"
            >
              Votre site ne convertit pas ? <br />
              <span className="italic font-light text-brand-blue text-glow-blue underline decoration-brand-blue/30 underline-offset-8">Bâtissez votre moteur</span> d'acquisition.
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-20 items-start">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="space-y-10"
              >
                <p className="text-xl md:text-2xl text-white/50 leading-relaxed font-light max-w-xl">
                  Arrêtez de brûler votre budget média sur des tunnels percés. 
                  Nous déploierons votre infrastructure de conversion optimisée en <span className="text-white border-b-2 border-brand-blue/50">72 heures</span>.
                </p>

                <div className="flex flex-wrap gap-8 pt-4">
                  <LiquidButton size="lg" className="font-display uppercase tracking-[0.2em] text-[11px] font-bold px-12 py-6 shadow-[0_20px_60px_rgba(0,71,204,0.4)]" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                    Vérifier mon ROI potentiel <ArrowUpRight className="w-5 h-5 ml-2" />
                  </LiquidButton>
                </div>
                
                <div className="flex items-center gap-10 opacity-40">
                   {['155k€ ROI Moyen', '+4000% CA'].map(stat => (
                     <div key={stat} className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] font-display text-white">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                        {stat}
                     </div>
                   ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={heroInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 1.2, delay: 0.5 }}
                className="hidden lg:block relative"
              >
                <div className="absolute -inset-20 bg-brand-blue/5 blur-[120px] rounded-full" />
                <div className="glass-card relative border-white/5 bg-white/[0.02] backdrop-blur-xl p-8 rounded-[2.5rem]">
                   <div className="flex flex-col gap-6">
                      <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-white/30 font-display">
                         <span>Diagnostic Initial</span>
                         <span className="text-brand-blue px-2 py-1 rounded bg-brand-blue/10">Inactif</span>
                      </div>
                      <div className="space-y-2">
                         <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: '15%' }}
                              animate={heroInView ? { width: '92%' } : {}}
                              transition={{ duration: 2.5, ease: "easeInOut" }}
                              className="h-full bg-brand-blue" 
                            />
                         </div>
                         <div className="flex justify-between text-[9px] text-white/20 font-display">
                            <span>Efficacité Actuelle</span>
                            <span>Optimal (Target)</span>
                         </div>
                      </div>
                      <p className="text-sm text-white/60 font-light leading-relaxed italic">
                        "En 30 jours, nous avons transformé leur site passif en un générateur de leads actif ×5."
                      </p>
                   </div>
                </div>
              </motion.div>
            </div>
          </div>
          
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/20"
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </section>

        {/* PARTNER MARQUEE */}
        <div className="w-full relative border-y border-white/5 bg-white/[0.01] py-10 overflow-hidden flex items-center">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, ease: "linear", repeat: Infinity }}
            className="flex whitespace-nowrap shrink-0"
          >
            {[...PARTNERS, ...PARTNERS].map((partner, i) => (
              <div key={i} className="flex items-center px-16 group cursor-default">
                <p className="text-xs md:text-sm font-display text-white/20 uppercase tracking-[0.3em] group-hover:text-white/60 transition-colors duration-500">{partner}</p>
                {i !== PARTNERS.length * 2 - 1 && <div className="w-1.5 h-1.5 rounded-full bg-brand-blue/20 ml-16" />}
              </div>
            ))}
          </motion.div>
        </div>

        {/* PROBLEM MIRROR */}
        <ProblemMirror />

        {/* COMPARISON */}
        <ComparisonSection />

        {/* STATS */}
        <section className="py-32 px-4 md:px-12 relative z-10 border-b border-white/5">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-20">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="flex flex-col items-center text-center gap-6"
              >
                <div className="flex items-end gap-2">
                  <SevenSegmentDisplay
                    value={stat.value}
                    digitWidth={40}
                    onColor="#0047CC"
                    offColor="rgba(0,71,204,0.05)"
                  />
                  <span className="text-brand-blue font-display text-4xl font-light mb-1">{stat.suffix}</span>
                </div>
                <p className="text-[11px] text-white/30 uppercase tracking-[0.3em] font-display">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* RESULTS EVIDENCE */}
        <BentoTestimonials />

        {/* AEO FAQ */}
        <AEOFAQ />

        {/* PROCESS SECTION */}
        <div id="process">
          <ProcessSection />
        </div>

        {/* SOLUTION MECHANISM (Simplified Expertise) */}
        <section className="py-32 px-6 md:px-16 relative z-10 bg-white/[0.01]" id="solution">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-24">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/60 text-[10px] uppercase tracking-[0.25em] mb-6">
                Le Mécanisme
              </div>
              <h2 className="text-5xl md:text-7xl font-display tracking-tight leading-tight">
                L'infrastructure qui <br />
                <span className="text-brand-blue italic font-light text-glow-blue">garantit la capture.</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
               {[
                 { title: "Acquisition (SEO & Ads)", desc: "Trouver l'intention là où elle se trouve — les agents IA et les recherches à haute valeur.", items: ["AEO Engineering", "Semantic Search", "PPC Performance"] },
                 { title: "Conversion (Site Engine)", desc: "Transformer 15% du trafic au lieu de 2% avec une infrastructure Decision-Oriented.", items: ["Decision-First UI", "A/B Scaling", "IA Form Qualifier"] },
                 { title: "Scaling (Data & Revenue)", desc: "Modéliser et prédire les revenus pour scaler avec certitude mathématique.", items: ["LTV Optimization", "Churn Prediction", "Revenue Operations"] }
               ].map((step, i) => (
                 <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="relative p-8 rounded-[2rem] border border-white/5 bg-white/[0.015]"
                 >
                    <div className="absolute top-0 right-0 p-8">
                       <span className="text-brand-blue/20 font-display text-4xl">0{i+1}</span>
                    </div>
                    <h3 className="text-xl font-display mb-6 pt-4">{step.title}</h3>
                    <p className="text-sm text-white/40 font-light mb-8 leading-relaxed">{step.desc}</p>
                    <ul className="space-y-4">
                       {step.items.map(item => (
                         <li key={item} className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-white/20">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                            {item}
                         </li>
                       ))}
                    </ul>
                 </motion.div>
               ))}
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <div id="contact" className="relative py-24 px-6 md:px-16 border-t border-white/5">
           <div className="max-w-4xl mx-auto text-center mb-20">
              <h2 className="text-4xl md:text-7xl font-display mb-8">Arrêtez de brûler votre budget.</h2>
              <p className="text-white/40 text-lg md:text-xl font-light leading-relaxed">
                 Réservez un call de 15 minutes. On identifie vos fuites de conversion. 
                 Si on ne peut pas générer x10 ROI, on ne travaillera pas ensemble.
              </p>
           </div>
           <InteractiveQualifier />
        </div>
      </main>

      <footer className="relative border-t border-white/5 overflow-hidden z-10 bg-black">
        <div className="absolute inset-0 z-0 opacity-20">
          <FallingPattern color="rgba(0, 71, 204, 0.4)" backgroundColor="transparent" density={0.8} />
        </div>
        
        <div className="relative z-10 py-24 px-8 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <p className="font-display text-5xl font-bold tracking-tighter text-white mb-8">
                link<span className="text-brand-blue">&</span>grow
              </p>
              <p className="text-white/40 font-light max-w-md leading-relaxed">
                Basés à Paris, nous accompagnons les entreprises B2B vers une croissance technologique et prédictible.
              </p>
              <div className="flex gap-6 mt-10">
                {['LinkedIn', 'Twitter', 'Instagram'].map(social => (
                  <a key={social} href="#" className="text-[10px] uppercase tracking-widest text-white/30 hover:text-brand-blue transition-colors">
                    {social}
                  </a>
                ))}
              </div>
            </div>
            
            <div className="glass-card flex flex-col items-start gap-8">
              <h4 className="text-2xl font-display">Parlons de vos chiffres.</h4>
              <LiquidButton size="lg" className="w-full font-display uppercase tracking-widest text-[11px] font-bold" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Book a Strategy Call
              </LiquidButton>
              <p className="text-[10px] text-white/20 uppercase tracking-widest">Réponse sous 4 heures ouvrées.</p>
            </div>
          </div>
          
          <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
             <p className="text-[10px] text-white/30 uppercase tracking-widest">© 2026 Link&Grow Studio. Built for impact.</p>
             <div className="flex gap-8 text-[10px] uppercase tracking-widest text-white/30">
                <a href="#" className="hover:text-white transition-colors">Legal</a>
                <a href="#" className="hover:text-white transition-colors">Privacy</a>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
