"use client";

import Image from "next/image";
import DepthText from "@/components/DepthText";
import SplitText from "@/components/SplitText";
import ElectricBorder from "@/components/ElectricBorder";
import FadeInOnScroll from "@/components/FadeInOnScroll";
import StarBackground from "@/components/StarBackground";
import MagicRings from "@/components/MagicRings";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-transparent transition-colors duration-300">
      {/* Background Animations */}
      <div className="absolute inset-0 z-0 opacity-40">
        <MagicRings
          color="#EAB308"
          colorTwo="#F59E0B"
          speed={1}
          ringCount={5}
          opacity={0.8}
        />
      </div>
      <StarBackground starCount={200} speed={0.3} />

      {/* Additional glow for depth */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 w-full pt-16">
        {/* Animated Logo / Icon */}
        <FadeInOnScroll direction="down" duration={1000}>
          <div className="mb-8 relative group">
            <div className="absolute inset-0 bg-yellow-500/20 blur-xl rounded-full scale-150 animate-pulse" />
            
            {/* Ornamental Frame */}
            <div className="absolute -inset-4 border border-yellow-500/30 rounded-full scale-[1.05] group-hover:scale-[1.1] transition-transform duration-700 opacity-50 border-dashed" />
            <div className="absolute -inset-2 border-2 border-yellow-500/10 rounded-full scale-100 group-hover:scale-[1.05] transition-transform duration-700 opacity-70" />

            <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full border border-yellow-500/40 overflow-hidden bg-white/40 dark:bg-black/40 backdrop-blur-md z-10">
              <Image
                src="/logoone.png"
                alt="شعار سير الأبطال"
                fill
                className="object-cover p-2 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)] group-hover:scale-110 transition-transform duration-500"
                priority
              />
            </div>
          </div>
        </FadeInOnScroll>

        {/* 3D Depth Title */}
        <div className="mb-6 h-[80px] md:h-[150px] flex items-center justify-center w-full relative">
          <DepthText
            text="سير الأبطال"
            faceColor="#EAB308"
            depthColor="#854d0e"
            depth={3}
            layers={15}
            fontSize="clamp(3.5rem, 10vw, 8rem)"
            fontWeight={900}
            tilt={5}
            perspective={800}
          />
        </div>

        {/* Subtitle with Split Text */}
        <div className="max-w-2xl mt-4 mb-12">
          <SplitText
            text="اكتشف أعظم قصص الصحابة، مواقفهم الخالدة، وتضحياتهم التي أنارت طريق التاريخ."
            className="text-lg md:text-2xl text-zinc-600 dark:text-zinc-300 leading-relaxed font-light"
            delay={40}
            duration={0.8}
            splitType="words"
            from={{ opacity: 0, y: 20 }}
            to={{ opacity: 1, y: 0 }}
            tag="p"
          />
        </div>

        {/* Call to Action Button */}
        <FadeInOnScroll direction="up" delay={800} distance={20}>
          <a href="#companions" className="group relative inline-block">
            <ElectricBorder
              color="#EAB308"
              speed={1.5}
              chaos={0.15}
              borderRadius={9999}
              className="px-8 py-3 text-lg font-bold text-zinc-900 dark:text-white bg-slate-200/50 dark:bg-black/50 backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-yellow-500/10"
            >
              ابدأ الرحلة
            </ElectricBorder>
          </a>
        </FadeInOnScroll>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">اكتشف المزيد</span>
        <div className="relative flex items-center justify-center w-8 h-8">
          <div className="absolute inset-0 rounded-full border border-yellow-500/50 animate-ping opacity-75" />
          <svg
            className="w-5 h-5 text-yellow-600 dark:text-yellow-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
