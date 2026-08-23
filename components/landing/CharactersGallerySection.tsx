"use client";

import Link from "next/link";
import FadeInOnScroll from "@/components/FadeInOnScroll";
import ScrollFloat from "@/components/ScrollFloat";
import ProfileCard from "@/components/ProfileCard";
import { companionsData } from "@/lib/companions-data";

export default function CharactersGallerySection() {
  const companions = Object.values(companionsData);

  return (
    <section
      className="relative py-24 md:py-36 px-4 overflow-hidden"
      id="characters-gallery"
    >
      {/* Background effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px]  rounded-full blur-[180px]" />
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px]  rounded-full blur-[150px]" />
      </div>

      {/* Top ornamental border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-16">
          <ScrollFloat
            containerClassName="text-3xl md:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-white mb-4"
            textClassName="inline-block"
          >
            أبطال الإسلام
          </ScrollFloat>
          <FadeInOnScroll delay={200}>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto text-lg">
              شخصيات غيّرت مجرى التاريخ بإيمانها وشجاعتها وتضحياتها
            </p>
          </FadeInOnScroll>
        </div>

        {/* Characters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {companions.map((companion, index) => (
            <FadeInOnScroll
              key={companion.id}
              delay={index * 100}
              direction="up"
              distance={50}
            >
              <Link
                href={`/companions/${companion.id}`}
                className="block group h-full"
              >
                <ProfileCard
                  avatarUrl={companion.image}
                  name={companion.name}
                  title={companion.title}
                  handle="سير_الأبطال"
                  status="اقرأ سيرته كاملة"
                  contactText="اكتشف سيرته"
                  className="w-full h-full"
                  showUserInfo
                  enableTilt={true}
                  enableMobileTilt
                  onContactClick={() => console.log("Contact clicked")}
                  behindGlowColor="rgba(125, 190, 255, 0.67)"
                  behindGlowEnabled={false}
                  innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
                />
              </Link>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
