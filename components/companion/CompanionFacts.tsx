"use client";

import SpotlightCard from "@/components/SpotlightCard";

interface CompanionFactsProps {
  facts: {
    birth: string;
    death: string;
    battles: string;
    hadiths: string;
  };
}

export default function CompanionFacts({ facts }: CompanionFactsProps) {
  const factItems = [
    { icon: "🎂", label: "الميلاد", value: facts.birth },
    { icon: "🕊️", label: "الوفاة", value: facts.death },
    { icon: "⚔️", label: "الغزوات", value: facts.battles },
    { icon: "📜", label: "الأحاديث", value: facts.hadiths },
  ];

  return (
    <section className="relative -mt-16 z-20 max-w-6xl mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {factItems.map((item, index) => (
          <SpotlightCard
            key={index}
            className="!bg-slate-100/60 dark:!bg-black/60 !border-yellow-500/10 backdrop-blur-md p-6 text-center hover:!border-yellow-500/30 transition-colors duration-300"
            spotlightColor="rgba(234, 179, 8, 0.15)"
          >
            <div className="text-3xl mb-3">{item.icon}</div>
            <div className="text-zinc-600 dark:text-zinc-500 text-sm mb-1">{item.label}</div>
            <div className="text-yellow-600 dark:text-yellow-500 font-bold">{item.value}</div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
