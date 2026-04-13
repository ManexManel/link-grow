import { motion } from "framer-motion";
import { BentoGrid, BentoGridItem } from "../ui/bento-grid";
import { Search, PenTool, Rocket } from "lucide-react";
import { BorderBeam } from "../ui/border-beam";

const STEPS = [
  {
    title: "Attirer",
    label: "INBOUND MARKETING",
    description: "Nous créons du contenu stratégique qui attire vos prospects idéaux — SEO, blog, réseaux sociaux.",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[8rem] rounded-xl bg-gradient-to-br from-brand-blue/20 to-transparent flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-0" />
        <img 
          src="/image_3.jpg" 
          alt="Attirer" 
          className="w-24 h-24 rounded-full object-cover border-2 border-brand-blue/50 shadow-[0_0_20px_rgba(0,71,204,0.3)] z-10"
        />
      </div>
    ),
    icon: <Search className="h-4 w-4 text-brand-blue" />,
    className: "md:col-span-1 md:row-span-2",
  },
  {
    title: "Convertir",
    label: "LEAD GENERATION",
    description: "Landing pages, formulaires, email marketing et CRM pour transformer vos visiteurs en leads qualifiés.",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[4rem] rounded-xl bg-brand-blue/5 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20 z-0" />
        <img 
          src="/image_4.jpg" 
          alt="Convertir" 
          className="w-20 h-20 rounded-full object-cover border-2 border-brand-blue/50 shadow-[0_0_20px_rgba(0,71,204,0.3)] z-10"
        />
      </div>
    ),
    icon: <PenTool className="h-4 w-4 text-brand-blue" />,
    className: "md:col-span-2 md:row-span-1",
  },
  {
    title: "Fidéliser",
    label: "MARKETING AUTOMATION",
    description: "Workflows automatisés et nurturing pour que vos clients reviennent — et vous recommandent.",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[4rem] rounded-xl bg-brand-blue/10 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20 z-0" />
        <img 
          src="/image_5.jpg" 
          alt="Fidéliser" 
          className="w-20 h-20 rounded-full object-cover border-2 border-brand-blue/50 shadow-[0_0_20px_rgba(0,71,204,0.3)] z-10"
        />
      </div>
    ),
    icon: <Rocket className="h-4 w-4 text-brand-blue" />,
    className: "md:col-span-2 md:row-span-1",
  },
];

export const BentoProcess = () => {
  return (
    <section className="py-32 px-6 md:px-16 bg-white/[0.01]" id="process">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/60 text-xs uppercase tracking-[0.25em] mb-6"
          >
            L'Inbound Infrastructure
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-display tracking-tight leading-tight text-white mb-6"
          >
            Zéro friction.<br />
            <span className="text-brand-blue italic font-light text-glow-blue">Vitesse maximale.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 font-light leading-relaxed max-w-xl"
          >
            Nous ne facturons pas à l'heure, mais au résultat. Notre méthodologie propriétaire nous permet de livrer votre infrastructure de revenus en un temps record.
          </motion.p>
        </div>

        <BentoGrid className="md:auto-rows-[20rem]">
          {STEPS.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative group ${step.className}`}
            >
              <BentoGridItem
                title={<div className="flex items-center gap-2">
                  <span className="text-brand-blue-light text-[10px] uppercase tracking-widest">{step.label}</span>
                  <span>{step.title}</span>
                </div>}
                description={<div className="line-clamp-3">{step.description}</div>}
                header={step.header}
                icon={step.icon}
                className="h-full border-white/10 bg-white/[0.02] hover:bg-white/[0.04]"
              />
              <BorderBeam 
                size={250} 
                duration={12} 
                delay={i * 2} 
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
            </motion.div>
          ))}
        </BentoGrid>
      </div>
    </section>
  );
};
