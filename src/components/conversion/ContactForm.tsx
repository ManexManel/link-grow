import React from "react";
import { InteractiveHoverButton } from "../ui/interactive-hover-button";

export const ContactForm = ({ onSuccess }: { onSuccess?: () => void }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation d'envoi
    alert("Votre demande a été enregistrée avec succès. Notre équipe vous recontactera sous 24h.");
    if (onSuccess) onSuccess();
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="mb-10">
        <h2 className="text-3xl font-display font-medium text-white mb-3">Planifier votre entretien</h2>
        <p className="text-white/40 font-light text-sm">Modélisons votre infrastructure de revenus en 15 minutes.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-display pl-1">Nom Complet</label>
          <input 
            type="text" 
            required 
            placeholder="Ex: Jean Dupont"
            className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-brand-blue/40 transition-all placeholder:text-white/10" 
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-display pl-1">Email Professionnel</label>
          <input 
            type="email" 
            required 
            placeholder="jean@entreprise.fr"
            className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-brand-blue/40 transition-all placeholder:text-white/10" 
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-display pl-1">Nom de l'agence</label>
          <input 
            type="text" 
            required 
            placeholder="Votre Entreprise"
            className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-brand-blue/40 transition-all placeholder:text-white/10" 
          />
        </div>

        <div className="pt-4">
          <InteractiveHoverButton type="submit" className="w-full py-4 text-sm uppercase tracking-widest font-display">
            Valider la demande
          </InteractiveHoverButton>
        </div>

        <p className="text-[9px] text-white/20 text-center uppercase tracking-widest">
          Conformité RGPD · Données sécurisées
        </p>
      </form>
    </div>
  );
};
