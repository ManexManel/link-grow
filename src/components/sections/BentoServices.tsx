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
    header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-brand-blue/20 to-transparent" />,
    icon: <LineChart className="h-4 w-4 text-brand-blue" />,
    className: "md:col-span-2",
  },
  {
    title: "Google Ads & PPC",
    description: "Campagnes performantes et ROI mesurable sur tous vos leviers d'acquisition.",
    header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-brand-blue/10 to-brand-blue/5" />,
    icon: <BarChart3 className="h-4 w-4 text-brand-blue" />,
    className: "md:col-span-1",
  },
  {
    title: "SEO & Contenu",
    description: "Visibilité organique durable grâce à une autorité sémantique renforcée.",
    header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-brand-blue/5 to-brand-blue/10" />,
    icon: <Search className="h-4 w-4 text-brand-blue" />,
    className: "md:col-span-1",
  },
  {
    title: "Marketing Automation",
    description: "CRM, HubSpot et workflows intelligents pour transformer vos leads en clients.",
    header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-brand-blue/20 to-transparent" />,
    icon: <Workflow className="h-4 w-4 text-brand-blue" />,
    className: "md:col-span-2",
  },
  {
    title: "Réseaux Sociaux",
    description: "Engagez votre audience sur Instagram, Facebook et LinkedIn avec impact.",
    header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-brand-blue/10 to-transparent" />,
    icon: <Share2 className="h-4 w-4 text-brand-blue" />,
    className: "md:col-span-1",
  },
  {
    title: "Web Design & Dev",
    description: "Sites haute couture optimisés pour une conversion maximale.",
    header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-brand-blue/5 to-brand-blue/20" />,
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
                description={item.description}
                header={item.header}
                icon={item.icon}
                className="h-full border-white/5 bg-white/[0.02] hover:bg-white/[0.04]"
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
