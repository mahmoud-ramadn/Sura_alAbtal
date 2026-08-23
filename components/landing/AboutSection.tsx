"use client";

import SplitText from "@/components/SplitText";
import CountUp from "@/components/CountUp";
import FadeInOnScroll from "@/components/FadeInOnScroll";
import TiltCard from "@/components/TiltCard";

export default function AboutSection() {
  return (
    <section className="relative py-24 md:py-32 px-4 overflow-hidden bg-slate-50 dark:bg-transparent transition-colors duration-300" id="about">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-yellow-500/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Decorative element */}
        <FadeInOnScroll direction="down" duration={800}>
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="block w-16 h-px bg-gradient-to-l from-yellow-500/50 to-transparent" />
            <span className="text-yellow-500 text-2xl">❖</span>
            <span className="block w-16 h-px bg-gradient-to-r from-yellow-500/50 to-transparent" />
          </div>
        </FadeInOnScroll>

        {/* Heading */}
        <div className="mb-10">
          <SplitText
            text="عن الموقع"
            className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white"
            delay={50}
            duration={1}
            splitType="words"
            from={{ opacity: 0, y: 50 }}
            to={{ opacity: 1, y: 0 }}
            tag="h2"
          />
        </div>

        {/* Content */}
        <div className="space-y-6 text-lg md:text-xl text-zinc-600 dark:text-zinc-300 leading-relaxed font-light">
          <FadeInOnScroll delay={200}>
            <p>
              موقع <strong className="font-bold text-yellow-600 dark:text-yellow-500">سير الأبطال</strong> هو نافذتك
              للتعرف على أعظم جيل عرفته البشرية، جيل الصحابة الكرام الذين تربوا في
              مدرسة النبوة.
            </p>
          </FadeInOnScroll>
          <FadeInOnScroll delay={400}>
            <p>
              نهدف إلى تقديم قصصهم ومواقفهم البطولية بأسلوب عصري وتصميم تفاعلي
              يُلهم الأجيال ويُقرّبهم من سير هؤلاء العظماء.
            </p>
          </FadeInOnScroll>
        </div>

        {/* Stats / Badges */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto">
          {[
            { number: 4, label: "صحابة", suffix: "+" },
            { number: 10, label: "قصة ملهمة", suffix: "+" },
            { number: 100, label: "دروس وعبر", suffix: "∞" },
          ].map((stat, i) => (
            <FadeInOnScroll key={stat.label} delay={i * 200 + 600} direction="up">
              <TiltCard tiltAmount={10} glareOpacity={0.1}>
                <div className="text-center p-6 rounded-2xl border border-yellow-500/10 bg-white/50 dark:bg-yellow-500/[0.02] backdrop-blur-sm h-full">
                  <div className="text-3xl md:text-5xl font-bold text-yellow-600 dark:text-yellow-500 mb-2 flex items-center justify-center gap-1">
                    {stat.label === "دروس وعبر" ? (
                      <span>∞</span>
                    ) : (
                      <>
                        <CountUp target={stat.number} duration={2500} />
                        <span>{stat.suffix}</span>
                      </>
                    )}
                  </div>
                  <div className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base font-medium">{stat.label}</div>
                </div>
              </TiltCard>
            </FadeInOnScroll>
          ))}
        </div>

        {/* Decorative bottom ornament */}
        <FadeInOnScroll delay={1000} distance={20}>
          <div className="flex items-center justify-center gap-3 mt-16">
            <span className="block w-24 h-px bg-gradient-to-l from-yellow-500/40 to-transparent" />
            <span className="text-yellow-500/50 text-2xl">❖</span>
            <span className="block w-24 h-px bg-gradient-to-r from-yellow-500/40 to-transparent" />
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}
