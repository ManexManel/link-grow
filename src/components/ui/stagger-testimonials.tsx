"use client"

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const SQRT_5000 = Math.sqrt(5000);

const testimonials = [
  {
    tempId: 0,
    testimonial: "Em 6 meses com a Link&Grow, triplicámos o número de leads qualificados. Não é marketing — é engenharia de crescimento.",
    by: "João Mendes, Diretor de Marketing · ERA Portugal",
    imgSrc: "https://i.pravatar.cc/150?img=11"
  },
  {
    tempId: 1,
    testimonial: "O diagnóstico inicial foi o ponto de viragem. Duplicámos o pipeline de leads qualificados em 60 dias.",
    by: "Sophie L., Marketing Director · Aura Consulting",
    imgSrc: "https://i.pravatar.cc/150?img=5"
  },
  {
    tempId: 2,
    testimonial: "Uma abordagem puramente ROI-first. Cada euro investido retorna de forma mensurável. Nada de promessas vazias.",
    by: "Marc R., Fondateur · Zenith Tech",
    imgSrc: "https://i.pravatar.cc/150?img=3"
  },
  {
    tempId: 3,
    testimonial: "A automatização que implementaram poupou-nos semanas de trabalho manual. Uma masterclass em marketing B2B.",
    by: "Elena V., COO · Flux Media Group",
    imgSrc: "https://i.pravatar.cc/150?img=9"
  },
  {
    tempId: 4,
    testimonial: "Criaram um sistema de geração de leads que funciona 24/7 sem intervenção manual. Resultados em menos de 30 dias.",
    by: "Thomas D., CEO · Nexo Group",
    imgSrc: "https://i.pravatar.cc/150?img=12"
  },
  {
    tempId: 5,
    testimonial: "O ROI que obtivemos com a Link&Grow é incomparável. O sistema pagou-se a si próprio em 6 semanas.",
    by: "Víctor M., Finance Director · RevenuePeak",
    imgSrc: "https://i.pravatar.cc/150?img=15"
  },
  {
    tempId: 6,
    testimonial: "Tentámos várias agências. A Link&Grow é a única que fala a língua dos números e entrega resultados reais.",
    by: "Naomi K., Innovation Lead · FutureTech",
    imgSrc: "https://i.pravatar.cc/150?img=47"
  },
];

interface TestimonialCardProps {
  position: number;
  testimonial: typeof testimonials[0];
  handleMove: (steps: number) => void;
  cardSize: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  position, testimonial, handleMove, cardSize
}) => {
  const isCenter = position === 0;

  return (
    <div
      onClick={() => handleMove(position)}
      className={cn(
        "absolute left-1/2 top-1/2 cursor-pointer border p-8 transition-all duration-500 ease-in-out rounded-2xl",
        isCenter
          ? "z-10 bg-brand-blue border-brand-blue shadow-[0_0_60px_rgba(0,71,204,0.4)]"
          : "z-0 bg-white/[0.03] border-white/10 hover:border-brand-blue/30 backdrop-blur-sm"
      )}
      style={{
        width: cardSize,
        height: cardSize,
        transform: `
          translate(-50%, -50%)
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter ? "0px 8px 0px 4px rgba(0,71,204,0.2)" : undefined
      }}
    >
      <span
        className="absolute block origin-top-right rotate-45 bg-white/10"
        style={{ right: -2, top: 48, width: SQRT_5000, height: 1 }}
      />
      <img
        src={testimonial.imgSrc}
        alt={testimonial.by.split(',')[0]}
        className="mb-5 h-12 w-12 rounded-full object-cover object-top ring-2 ring-white/20"
        style={{ boxShadow: isCenter ? "3px 3px 0px rgba(0,0,0,0.3)" : "3px 3px 0px rgba(0,0,0,0.5)" }}
      />
      <h3 className={cn(
        "text-sm sm:text-base font-medium leading-relaxed font-body",
        isCenter ? "text-white" : "text-white/80"
      )}>
        "{testimonial.testimonial}"
      </h3>
      <p className={cn(
        "absolute bottom-8 left-8 right-8 mt-2 text-xs uppercase tracking-widest font-display",
        isCenter ? "text-white/70" : "text-white/30"
      )}>
        — {testimonial.by}
      </p>
    </div>
  );
};

export const StaggerTestimonials: React.FC = () => {
  const [cardSize, setCardSize] = useState(365);
  const [testimonialsList, setTestimonialsList] = useState(testimonials);

  const handleMove = (steps: number) => {
    const newList = [...testimonialsList];
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift();
        if (!item) return;
        newList.push({ ...item, tempId: Math.random() });
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop();
        if (!item) return;
        newList.unshift({ ...item, tempId: Math.random() });
      }
    }
    setTestimonialsList(newList);
  };

  useEffect(() => {
    const updateSize = () => {
      setCardSize(window.matchMedia("(min-width: 640px)").matches ? 365 : 290);
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div className="relative w-full overflow-hidden" style={{ height: 580 }}>
      {testimonialsList.map((testimonial, index) => {
        const position = testimonialsList.length % 2
          ? index - (testimonialsList.length + 1) / 2
          : index - testimonialsList.length / 2;
        return (
          <TestimonialCard
            key={testimonial.tempId}
            testimonial={testimonial}
            handleMove={handleMove}
            position={position}
            cardSize={cardSize}
          />
        );
      })}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 z-20">
        <button
          onClick={() => handleMove(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/60 hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-all backdrop-blur-sm"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={() => handleMove(1)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/60 hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-all backdrop-blur-sm"
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
