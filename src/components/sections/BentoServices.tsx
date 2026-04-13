import { motion } from "framer-motion";
import { BentoGrid, BentoGridItem } from "../ui/bento-grid";
import { 
  LineChart, 
  Search, 
  BarChart3, 
  Workflow, 
  Share2, 
  Layout 
} from "lucide-react";
import { BorderBeam } from "../ui/border-beam";

const SERVICES = [
  {
    title: "Inbound Marketing",
    description: "Stratégie 360° orientée résultats pour attirer vos prospects idéaux.",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden border border-brand-blue/10">
        <img src="/image_3.jpg" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt="Inbound Focus" />
      </div>
    ),
    icon: <Search className="h-4 w-4 text-brand-blue" />,
    className: "md:col-span-2",
  },
  {
    title: "Google Ads",
    description: "Visualisation de vos performances en temps réel sur notre tableau de bord data-rich.",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden border border-brand-blue/10">
        <img src="/image_1.png" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt="Google Ads Dashboard" />
      </div>
    ),
    icon: <LineChart className="h-4 w-4 text-brand-blue" />,
    className: "md:col-span-1",
  },
  {
    title: "Meta Ads (B2B)",
    description: "Mockups publicitaires impactants conçus pour capter l'attention de vos prospects.",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden border border-brand-blue/10">
        <img src="/media__1776044335874.jpg" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt="Meta Ads Mockup" />
      </div>
    ),
    icon: <Share2 className="h-4 w-4 text-brand-blue" />,
    className: "md:col-span-1",
  },
  {
    title: "SEO",
    description: "Visibilité organique durable grâce à une autorité sémantique renforcée.",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden border border-brand-blue/10">
         <img src="/image_90f1a1.png" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt="SEO Rocket" />
      </div>
    ),
    icon: <BarChart3 className="h-4 w-4 text-brand-blue" />,
    className: "md:col-span-1",
  },
  {
    title: "Marketing Automation",
    description: "CRM, HubSpot et workflows intelligents pour transformer vos leads en clients.",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden border border-brand-blue/10">
         <img src="/image_90f585.jpg" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt="Automation Dashboard" />
      </div>
    ),
    icon: <Workflow className="h-4 w-4 text-brand-blue" />,
    className: "md:col-span-2",
  },
  {
    title: "E-Commerce",
    description: "Optimisation de vos boutiques en ligne pour maximiser vos ventes et votre croissance.",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden border border-brand-blue/10">
         <img src="/media__1776044335853.jpg" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt="E-Commerce Performance" />
      </div>
    ),
    icon: <Layout className="h-4 w-4 text-brand-blue" />,
    className: "md:col-span-1",
  },
  {
    title: "Génération de Leads",
    description: "Création de funnels d'acquisition haute performance pour alimenter vos équipes commerciales.",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden border border-brand-blue/10">
         <img src="/image_4.jpg" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt="Lead Generation Mockup" />
      </div>
    ),
    icon: <BarChart3 className="h-4 w-4 text-brand-blue" />,
    className: "md:col-span-1",
  },
  {
    title: "Web Design",
    description: "Maquettes de sites web modernes et optimisés pour la conversion.",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden border border-brand-blue/10">
         <img src="/media__1776044335822.jpg" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt="Web Design Mockup" />
      </div>
    ),
    icon: <Layout className="h-4 w-4 text-brand-blue" />,
    className: "md:col-span-1",
  },
];

export const BentoServices = () => {
  return (
    <section className="py-32 px-6 md:px-16 bg-dark-bg" id="services">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/60 text-xs uppercase tracking-[0.25em] mb-6"
          >
            Nos Expertises
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display tracking-tight text-white mb-6"
          >
            Un arsenal digital <br />
            <span className="text-brand-blue italic font-light">pour votre succès.</span>
          </motion.h2>
        </div>

        <BentoGrid className="max-w-6xl mx-auto">
          {SERVICES.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative group ${item.className}`}
            >
              <BentoGridItem
                title={item.title}
                description={<div className="line-clamp-3">{item.description}</div>}
                header={item.header}
                icon={item.icon}
                className="h-full border-white/10 bg-white/[0.02] hover:bg-white/[0.04]"
              />
              <BorderBeam 
                size={200} 
                duration={15} 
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
