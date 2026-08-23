"use client";

import FadeInOnScroll from "@/components/FadeInOnScroll";
import ScrollFloat from "@/components/ScrollFloat";

const promisedCompanions = [
  "أبو بكر الصديق",
  "عمر بن الخطاب",
  "عثمان بن عفان",
  "علي بن أبي طالب",
  "طلحة بن عبيد الله",
  "الزبير بن العوام",
  "عبد الرحمن بن عوف",
  "سعد بن أبي وقاص",
  "سعيد بن زيد",
  "أبو عبيدة بن الجراح",
];

export default function PromisedParadiseSection() {
  return (
    <section className="relative py-24 md:py-32 px-4 overflow-hidden bg-slate-100 dark:bg-slate-900 text-zinc-900 dark:text-white transition-colors duration-300" id="promised-paradise">
      {/* Background elegant gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-500/10 dark:from-yellow-900/20 via-slate-100 dark:via-slate-900 to-slate-100 dark:to-slate-900" />
      
      {/* Top and Bottom elegant borders */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-16 md:mb-24">
          <FadeInOnScroll direction="down" duration={800}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-sm font-medium mb-6">
              <span>✨</span>
              <span>صفوة الصفوة</span>
              <span>✨</span>
            </div>
          </FadeInOnScroll>

          <ScrollFloat
            containerClassName="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-white mb-6 leading-tight"
            textClassName="inline-block"
          >
            العشرة المبشرون بالجنة
          </ScrollFloat>
          
          <FadeInOnScroll delay={200}>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto text-lg md:text-xl font-light">
              بشرهم النبي ﷺ بالجنة وهم يمشون على الأرض، لصدق إيمانهم وعظيم بذلهم وتضحياتهم في سبيل الله.
            </p>
          </FadeInOnScroll>
        </div>

        {/* The 10 Names Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
          {promisedCompanions.map((name, index) => (
            <FadeInOnScroll
              key={index}
              delay={index * 100}
              direction="up"
              distance={40}
              className={`lg:${index < 5 ? "col-span-1" : "col-span-1"}`}
            >
              <div className="group relative flex items-center justify-center p-6 rounded-2xl bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/10 hover:bg-yellow-500/10 hover:border-yellow-500/30 transition-all duration-500 cursor-default overflow-hidden h-full">
                {/* Hover effect background */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/0 to-yellow-500/0 group-hover:from-yellow-500/10 group-hover:to-transparent transition-colors duration-500" />
                
                {/* Number Badge */}
                <div className="absolute top-2 right-2 text-xs font-bold text-black/20 dark:text-white/20 group-hover:text-yellow-500/40 transition-colors">
                  {String(index + 1).padStart(2, '0')}
                </div>

                <h3 className="relative z-10 text-xl font-bold text-zinc-700 dark:text-zinc-300 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors duration-300 text-center">
                  {name}
                </h3>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
