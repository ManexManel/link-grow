import { useState, useRef, useEffect } from 'react';
import { ContactForm } from './components/conversion/ContactForm';
import {
  Sheet,
  SheetContent,
} from "@/components/ui/sheet";
import { ProblemMirror } from './components/sections/ProblemMirror';
import { ComparisonSection } from './components/sections/ComparisonSection';
import { BentoProcess } from './components/sections/BentoProcess';
import { BentoServices } from './components/sections/BentoServices';
import { AEOFAQ } from './components/sections/AEOFAQ';
import { InteractiveHoverButton } from './components/ui/interactive-hover-button';
import { CustomCursor } from './components/ui/CustomCursor';
import { FallingPattern } from './components/ui/falling-pattern';
import { SevenSegmentDisplay } from './components/ui/7-segment-number';
import { motion, useScroll, useSpring, useInView, AnimatePresence, MotionConfig, useMotionValueEvent } from 'framer-motion';
import { ChevronDown, X, Menu, Star } from 'lucide-react';
import Lenis from 'lenis';
import { BentoTestimonials } from './components/sections/BentoTestimonials';

function ConversionSheet({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="bg-dark-bg border-white/5 w-full sm:max-w-md p-8 pt-16">
        <ContactForm onSuccess={onClose} />
      </SheetContent>
    </Sheet>
  );
}

const PARTNERS = [
  "HubSpot Solutions Partner",
  "Google Premier Partner",
  "Meta Business Partner",
  "Clutch Top B2B Agency",
  "Awwwards Nominee"
];

const STATS = [
  { value: "20", suffix: "+", label: "Spécialistes" },
  { value: "900", suffix: "+", label: "Projets conclus" },
  { value: "500", suffix: "+", label: "Clients" },
];

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => setHasScrolled(latest > 50));

  useEffect(() => {
    const handleOpen = () => setIsSheetOpen(true);
    window.addEventListener('open-modal', handleOpen);
    return () => window.removeEventListener('open-modal', handleOpen);
  }, []);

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
    <MotionConfig reducedMotion="user">
    <div className="relative z-0 min-h-screen bg-dark-bg selection:bg-brand-blue/30 selection:text-white overflow-x-hidden">
      <ConversionSheet isOpen={isSheetOpen} onClose={() => setIsSheetOpen(false)} />
      <CustomCursor />
      {/* Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-brand-blue z-[100] origin-left shadow-[0_0_10px_#0047CC]" style={{ scaleX }} />



      {/* Navigation */}
      <motion.nav 
        initial={{ height: 80 }}
        animate={{ height: hasScrolled ? 56 : 80 }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 w-full z-[100] px-6 md:px-12 flex justify-between items-center bg-gradient-to-b from-black/80 to-black/0 backdrop-blur-sm"
      >
        <a href="#" className="font-display text-2xl font-bold tracking-tighter text-white pointer-events-auto p-2 -ml-2 min-h-[44px] flex items-center">
          Link & Grow
        </a>
        <div className="flex items-center gap-6 lg:gap-12 pointer-events-auto min-w-0">
           <div className="hidden md:flex gap-4 lg:gap-8 text-xs uppercase tracking-[0.3em] font-display text-white/40 whitespace-nowrap overflow-hidden">
            <a href="#methode" className="hover:text-brand-blue transition-colors min-h-[44px] flex items-center shrink-0">Méthode</a>
            <a href="#services" className="hover:text-brand-blue transition-colors min-h-[44px] flex items-center shrink-0">Services</a>
            <a href="#equipe" className="hover:text-brand-blue transition-colors min-h-[44px] flex items-center shrink-0">Équipe</a>
            <a href="#resultats" className="hover:text-brand-blue transition-colors min-h-[44px] flex items-center shrink-0">Résultats</a>
            <a href="#contact" className="hover:text-brand-blue transition-colors min-h-[44px] flex items-center shrink-0">Contact</a>
          </div>
          <div className="hidden md:block shrink-0">
            <InteractiveHoverButton className="text-xs shadow-2xl active:scale-95 px-4 py-3 min-h-[44px]" onClick={() => setIsSheetOpen(true)}>
              Réserver un appel stratégique
            </InteractiveHoverButton>
          </div>
          <button 
             className="md:hidden shrink-0 text-white min-h-[44px] min-w-[44px] flex items-center justify-center -mr-2 active:scale-95 transition-transform"
             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
             {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-[88px] left-0 w-full bg-dark-bg/95 backdrop-blur-xl z-[90] border-b border-white/10 shadow-2xl"
          >
            <div className="flex flex-col p-6 gap-6 text-base uppercase tracking-widest font-display text-white/70">
               <a href="#methode" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white transition-colors min-h-[44px] flex items-center active:scale-95">Méthode</a>
               <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white transition-colors min-h-[44px] flex items-center active:scale-95">Services</a>
               <a href="#equipe" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white transition-colors min-h-[44px] flex items-center active:scale-95">Équipe</a>
               <a href="#resultats" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white transition-colors min-h-[44px] flex items-center active:scale-95">Résultats</a>
               <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white transition-colors min-h-[44px] flex items-center active:scale-95">Contact</a>
               <InteractiveHoverButton className="w-full text-center mt-4 min-h-[44px] active:scale-95" onClick={() => { setIsSheetOpen(true); setIsMobileMenuOpen(false); }}>
                 Réserver un appel stratégique
               </InteractiveHoverButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* HERO SECTION */}
         <section ref={heroRef} className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 pt-32 pb-20 overflow-hidden">
          {/* Subtle Radial Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-brand-blue/5 blur-[160px] rounded-full pointer-events-none z-0" />

          <div className="max-w-7xl w-full mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              className="inline-flex items-center gap-3 text-brand-blue-light font-display text-xs uppercase tracking-[0.4em] mb-10"
            >
              <span className="w-8 h-px bg-brand-blue/60" />
              <span>Marketing B2B Haute Performance</span>
            </motion.div>

            <h1 className="text-4xl md:text-7xl lg:text-[8rem] font-display font-black leading-[0.9] tracking-tighter mb-12 text-white max-w-6xl">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="block mb-4"
              >
                Vos clients idéaux.
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="block italic font-light text-brand-blue"
              >
                En 90 jours. Sans recruter.
              </motion.span>
            </h1>

            <div className="grid lg:grid-cols-2 gap-20 items-start">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="space-y-10"
              >
                <p className="text-xl md:text-2xl text-white/50 leading-relaxed font-light max-w-2xl">
                  L'infrastructure d'Inbound Marketing pour les agences marketing françaises qui exigent une croissance prévisible.
                </p>

                <div className="flex flex-col gap-4 pt-4">
                  <div className="flex flex-wrap gap-8">
                    <InteractiveHoverButton className="px-10 py-5 shadow-[0_20px_60px_rgba(0,71,204,0.4)] active:scale-95" onClick={() => setIsSheetOpen(true)}>
                      Réserver un appel stratégique
                    </InteractiveHoverButton>
                  </div>
                  <p className="text-xs text-white/30 uppercase tracking-[0.2em] font-display">
                    47 agences accompagnées · Résultats garantis sous 90 jours.
                  </p>
                </div>
                
                <div className="flex items-center flex-wrap gap-4 opacity-70">
                   {['Coaching : 743 nouvelles leads en 3 mois', 'Salles de sport : 400 leads générés par mois', 'E-commerce : +1 334% de revenus (Google Ads)'].map(stat => (
                     <div key={stat} className="flex items-center gap-3 text-[10px] md:text-xs uppercase tracking-[0.2em] font-display text-white whitespace-nowrap min-w-0 bg-brand-blue/10 border border-brand-blue/20 rounded-full px-4 py-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0 shadow-[0_0_8px_theme(colors.brand-blue-light)]" />
                        <span className="truncate">{stat}</span>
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
                      <div className="flex justify-between items-center text-xs uppercase tracking-widest text-white/30 font-display flex-wrap gap-2">
                         <span className="truncate">Diagnostic Initial</span>
                         <div className="flex gap-1">
                           {Array.from({ length: 5 }).map((_, i) => (
                             <Star key={i} className="w-4 h-4 text-brand-blue fill-brand-blue" />
                           ))}
                         </div>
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
                         <div className="flex justify-between text-xs text-white/20 font-display flex-wrap gap-2">
                            <span className="truncate">Efficacité Actuelle</span>
                            <span className="truncate">Optimal (Target)</span>
                         </div>
                      </div>
                      <p className="text-base text-white/60 font-light leading-relaxed italic">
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
        <section className="py-64 px-4 md:px-12 relative z-10 border-b border-white/10">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-12 lg:gap-20">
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
                    onColor="var(--color-brand-blue)"
                    offColor="rgba(0,71,204,0.05)"
                  />
                  <span className="text-brand-blue font-display text-4xl font-light mb-1">{stat.suffix}</span>
                </div>
                <p className="text-xs text-white/30 uppercase tracking-[0.3em] font-display">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* RESULTS EVIDENCE */}
        <BentoTestimonials />

        {/* AEO FAQ */}
        <AEOFAQ />

        {/* PROCESS SECTION */}
        <BentoProcess />

        {/* SOLUTION MECHANISM (Méthode / Piliers) */}
        {/* We keep this section for now if it serves a different purpose than the Growth Process */}
        <section className="py-64 px-6 md:px-16 relative z-10 bg-white/[0.01]" id="methode">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-24">
               <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/60 text-xs uppercase tracking-[0.25em] mb-6">
                L'Inbound Infrastructure
              </div>
              <h2 className="text-5xl md:text-7xl font-display tracking-tight leading-tight">
                Trois piliers pour <br />
                <span className="text-brand-blue italic font-light text-glow-blue">votre infrastructure de revenus.</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-12">
               {[
                 { title: "Attirer", label: "INBOUND MARKETING", desc: "Nous créons du contenu stratégique qui attire vos prospects idéaux — SEO, blog, réseaux sociaux.", image: "/image_3.jpg" },
                 { title: "Convertir", label: "LEAD GENERATION", desc: "Landing pages, formulaires, email marketing et CRM pour transformer vos visiteurs en leads qualifiés.", image: "/image_4.jpg" },
                 { title: "Fidéliser", label: "MARKETING AUTOMATION", desc: "Workflows automatisés et nurturing pour que vos clients reviennent — et vous recommandent.", image: "/image_5.jpg" }
               ].map((step, i) => (
                 <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="relative p-8 rounded-[2rem] border border-white/5 bg-white/[0.015] group hover:bg-white/[0.03] transition-all"
                 >
                    <div className="absolute top-0 right-0 p-8">
                       <div className="w-12 h-12 rounded-full overflow-hidden border border-brand-blue/30 shadow-[0_0_15px_rgba(0,71,204,0.2)]">
                          <img src={step.image} className="w-full h-full object-cover" alt={step.title} />
                       </div>
                    </div>
                    <div className="text-xs uppercase tracking-widest text-brand-blue-light mb-2 font-display">{step.label}</div>
                    <h3 className="text-xl font-display mb-6">{step.title}</h3>
                    <p className="text-base text-white/40 font-light mb-8 leading-relaxed">{step.desc}</p>
                 </motion.div>
               ))}
            </div>
          </div>
          <div className="flex justify-center mt-20">
            <InteractiveHoverButton onClick={() => setIsSheetOpen(true)}>
              Réserver un appel stratégique
            </InteractiveHoverButton>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <BentoServices />

        {/* ÉQUIPE SECTION */}
        <section className="py-64 px-6 md:px-16 relative z-10 border-t border-white/10 bg-black" id="equipe">
          <div className="max-w-7xl mx-auto">
             <div className="text-center mb-20">
               <h2 className="text-4xl md:text-6xl font-display tracking-tight">Une équipe d'experts purs.</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
               {[
                 { name: "João Oliveira", role: "CEO & Founder", image: "/image_9093ca.jpg", desc: "Spécialisé en stratégie digitale et croissance B2B." },
                 { name: "Vanessa Toste", role: "Digital Marketing & PPC Manager", image: "/image_9093ef.jpg", desc: "Experte en campagnes Google Ads haute performance." },
                 { name: "Goreti Pera", role: "Project & Account Manager", image: "/image_90936b.jpg", desc: "Votre point de contact dédié pour chaque projet." }
               ].map((member, i) => (
                 <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                 >
                    <div className="w-full aspect-[4/5] bg-white/5 rounded-3xl mb-4 relative overflow-hidden flex flex-col items-center justify-center p-6 border border-white/5 gap-6">
                       <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden bg-brand-blue-light shrink-0 flex items-center justify-center shadow-[0_0_30px_rgba(31,123,255,0.3)] border-2 border-brand-blue">
                          <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                       </div>
                       <div className="relative z-10 text-center w-full mt-auto">
                          <h3 className="text-xl font-display mb-1 line-clamp-2 overflow-hidden" title={member.name}>{member.name}</h3>
                          <p className="text-xs text-brand-blue uppercase tracking-widest font-display mb-0 truncate" title={member.role}>{member.role}</p>
                       </div>
                    </div>
                    <p className="text-base text-white/40 font-light px-4 text-center line-clamp-3 overflow-hidden">{member.desc}</p>
                 </motion.div>
               ))}
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <div id="contact" className="relative py-48 px-6 md:px-16 border-t border-white/10">
           <div className="max-w-4xl mx-auto text-center mb-20">
              <h2 className="text-4xl md:text-7xl font-display mb-8">Arrêtez de brûler votre budget.</h2>
              <p className="text-white/40 text-lg md:text-xl font-light leading-relaxed">
                 Réservez un call de 15 minutes. On identifie vos opportunités de croissance. 
                 Si on ne peut pas générer x10 ROI, on ne travaillera pas ensemble.
              </p>
           </div>
            <InteractiveHoverButton className="w-full py-6 active:scale-95" onClick={() => setIsSheetOpen(true)}>
               Réserver un appel stratégique
            </InteractiveHoverButton>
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
                Link & Grow
              </p>
              <p className="text-white/40 font-light max-w-md leading-relaxed">
                Inbound Marketing · Porto · Lisbonne · Paris
              </p>
              <p className="text-white/30 text-sm mt-4">
                joao.oliveira@linkandgrow.pt <br/>
                +351 937 366 484 <br/>
                Rua da Boavista, nº291, 3º Andar — 4050-102 Porto, Portugal
              </p>
              <div className="flex gap-6 mt-10">
                {['Facebook', 'Instagram', 'LinkedIn', 'Pinterest'].map(social => (
                  <a key={social} href="#" target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest text-white/30 hover:text-brand-blue transition-colors">
                    {social}
                  </a>
                ))}
              </div>
            </div>
            
            <div className="glass-card flex flex-col items-start gap-8 border-white/10">
              <h4 className="text-2xl font-display">Prêt pour votre infrastructure Inbound ?</h4>
              <InteractiveHoverButton className="w-full py-6 active:scale-95" onClick={() => setIsSheetOpen(true)}>
                Réserver un appel stratégique
              </InteractiveHoverButton>
            </div>
          </div>
          
          <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
             <p className="text-xs text-white/30 uppercase tracking-widest cursor-default">© 2026 Link & Grow. Tous droits réservés.</p>
             <div className="flex gap-6 lg:gap-8 text-xs uppercase tracking-widest text-white/30">
                <a href="#methode" className="hover:text-white transition-colors min-h-[44px] flex items-center">Méthode</a>
                <a href="#services" className="hover:text-white transition-colors min-h-[44px] flex items-center">Services</a>
                <a href="#equipe" className="hover:text-white transition-colors min-h-[44px] flex items-center">Équipe</a>
                <a href="#resultats" className="hover:text-white transition-colors min-h-[44px] flex items-center">Résultats</a>
                <a href="#contact" className="hover:text-white transition-colors min-h-[44px] flex items-center">Contact</a>
             </div>
          </div>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}

export default App;
