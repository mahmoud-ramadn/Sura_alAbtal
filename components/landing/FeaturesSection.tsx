"use client";

import SpotlightCard from "@/components/SpotlightCard";
import ShinyText from "@/components/ShinyText";
import ScrollFloat from "@/components/ScrollFloat";
import FadeInOnScroll from "@/components/FadeInOnScroll";

const features = [
  {
    icon: "📖",
    title: "قصص ملهمة",
    description:
      "اكتشف قصص الصحابة الذين ضحوا بكل غالٍ ونفيس في سبيل الله ونصرة دينه، قصصٌ تُحرّك القلوب وتُنير العقول.",
  },
  {
    icon: "⚔️",
    title: "مواقف بطولية",
    description:
      "تعرف على أعظم المواقف البطولية في تاريخ الإسلام، من غزوة بدر إلى فتح مكة، ومواقف الثبات والصمود.",
  },
  {
    icon: "🌟",
    title: "دروس وعبر",
    description:
      "استخلص الدروس والعبر من حياة الصحابة، دروسٌ في القيادة والإيمان والصبر والتوكل على الله.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative py-24 md:py-32 px-4 overflow-hidden">
      {/* Background effects */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-yellow-500/3 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-16">
          <ScrollFloat
            containerClassName="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4"
            textClassName="inline-block"
          >
            ماذا ستجد هنا
          </ScrollFloat>
          <FadeInOnScroll delay={300}>
            <p className="text-zinc-600 dark:text-zinc-500 text-base md:text-lg max-w-xl mx-auto">
              محتوى ثري ومتنوع يأخذك في رحلة عبر التاريخ الإسلامي
            </p>
          </FadeInOnScroll>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <FadeInOnScroll key={feature.title} delay={index * 200 + 400} direction="up" distance={30}>
              <SpotlightCard
                className="h-full bg-white/60 dark:bg-black/40 border-yellow-500/10 backdrop-blur-sm group hover:border-yellow-500/25 transition-colors duration-500"
                spotlightColor="rgba(234, 179, 8, 0.12)"
              >
                <div className="flex flex-col items-center text-center gap-4">
                  {/* Icon */}
                  <div className="relative text-5xl mb-2 transition-transform duration-500 group-hover:scale-110">
                    <div className="absolute inset-0 bg-yellow-500/20 blur-xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className="relative z-10">{feature.icon}</span>
                  </div>

                  {/* Title with ShinyText */}
                  <h3 className="text-xl md:text-2xl font-bold text-yellow-600 dark:text-yellow-500">
                    <ShinyText shimmerWidth={120} speed={4} spread={4}>
                      {feature.title}
                    </ShinyText>
                  </h3>

                  {/* Divider */}
                  <span className="block w-12 h-0.5 bg-gradient-to-r from-transparent via-yellow-500/40 to-transparent group-hover:w-20 transition-all duration-500" />

                  {/* Description */}
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </SpotlightCard>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
