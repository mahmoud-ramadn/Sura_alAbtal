"use client";

import ElectricBorder from "@/components/ElectricBorder";
import GradientText from "@/components/GradientText";

interface CompanionQuotesProps {
  quotes: string[];
}

export default function CompanionQuotes({ quotes }: CompanionQuotesProps) {
  if (!quotes || quotes.length === 0) return null;

  return (
    <section className="py-16 px-4 mb-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">مقولات مأثورة</h2>
          <span className="block w-16 h-1 bg-yellow-500/50 mx-auto rounded-full" />
        </div>

        <div className="grid gap-8">
          {quotes.map((quote, index) => (
            <ElectricBorder
              key={index}
              color="#EAB308"
              speed={2}
              chaos={0.1}
              borderRadius={24}
              className="p-8 md:p-12 text-center bg-slate-100/40 dark:bg-black/40 backdrop-blur-md"
            >
              <div className="text-yellow-500/20 text-6xl font-serif absolute top-4 right-6 select-none">
                ❝
              </div>
              <p className="relative z-10 text-xl md:text-3xl font-bold leading-relaxed text-zinc-800 dark:text-transparent">
                <GradientText
                  colors={["#FDE047", "#EAB308", "#D97706", "#FDE047"]}
                  animationSpeed={5}
                >
                  {quote}
                </GradientText>
              </p>
            </ElectricBorder>
          ))}
        </div>
      </div>
    </section>
  );
}
