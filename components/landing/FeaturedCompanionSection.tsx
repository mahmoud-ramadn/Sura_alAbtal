import Image from "next/image";
import Link from "next/link";
import SpotlightCard from "@/components/SpotlightCard";
import ScrollFloat from "@/components/ScrollFloat";
import FadeInOnScroll from "@/components/FadeInOnScroll";
import { companionsData } from "@/lib/companions-data";

export default function FeaturedCompanionSection() {
  const companionsList = Object.values(companionsData).slice(0, 4); // Only show top 4 here as featured

  return (
    <section className="relative py-24 md:py-32 px-4 overflow-hidden bg-slate-50 dark:bg-transparent transition-colors duration-300" id="companions">
      {/* Background effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-500/3 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-16">
          <ScrollFloat
            containerClassName="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4"
            textClassName="inline-block"
          >
            شخصيات بارزة
          </ScrollFloat>
          <FadeInOnScroll delay={300}>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto text-lg">
              تعرف على سير الخلفاء الراشدين وأبرز الصحابة الكرام الذين سطروا أروع صفحات التاريخ.
            </p>
          </FadeInOnScroll>
        </div>

        {/* Grid of Companions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {companionsList.map((companion, index) => (
            <FadeInOnScroll key={companion.id} delay={index * 150} direction={index % 2 === 0 ? "right" : "left"}>
              <Link href={`/companions/${companion.id}`} className="block group">
                <SpotlightCard
                  className="h-full flex flex-col bg-white/60 dark:bg-black/40 border-yellow-500/10 dark:border-yellow-500/15 backdrop-blur-sm group-hover:border-yellow-500/30 transition-colors duration-300"
                  spotlightColor="rgba(234, 179, 8, 0.15)"
                >
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    {/* Companion Image */}
                    <div className="relative flex-shrink-0">
                      <div className="absolute inset-0 bg-yellow-500/10 blur-xl rounded-full scale-110 group-hover:bg-yellow-500/20 transition-colors duration-500" />
                      <div className="relative w-32 h-32 rounded-2xl overflow-hidden border border-yellow-500/20 group-hover:scale-105 transition-transform duration-500 shadow-lg">
                        <Image
                          src={companion.image}
                          alt={companion.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 128px, 128px"
                        />
                      </div>
                    </div>

                    {/* Companion Info */}
                    <div className="flex-1 text-center sm:text-right">
                      <h3 className="text-xl md:text-2xl font-bold text-yellow-600 dark:text-yellow-500 mb-1 group-hover:text-yellow-500 dark:group-hover:text-yellow-400 transition-colors">
                        {companion.name}
                      </h3>
                      <div className="inline-block px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 mb-3">
                        <span className="text-yellow-600 dark:text-yellow-500/80 text-xs font-medium">{companion.title}</span>
                      </div>
                      <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed line-clamp-3 mb-4">
                        {companion.biography.earlyLife}
                      </p>
                      
                      <div className="inline-flex items-center gap-2 text-yellow-600 dark:text-yellow-500/80 font-medium text-sm group-hover:text-yellow-500 transition-colors">
                        <span>اقرأ سيرته كاملة</span>
                        <svg className="w-4 h-4 rotate-180 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Link>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
