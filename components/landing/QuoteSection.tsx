"use client";

import GradientText from "@/components/GradientText";
import FadeInOnScroll from "@/components/FadeInOnScroll";
import { useEffect, useRef, useState } from "react";

export default function QuoteSection() {
  const quoteRef = useRef<HTMLDivElement>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!quoteRef.current) return;
      const rect = quoteRef.current.getBoundingClientRect();
      const scrollPos = window.scrollY;
      
      // Only animate if in viewport or close
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setOffsetY((scrollPos - rect.top) * -0.1);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={quoteRef} className="relative py-24 md:py-36 px-4 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-yellow-500/5 rounded-full blur-[180px]" />
        {/* Subtle border top and bottom */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Decorative quote marks with parallax */}
        <div 
          className="absolute -top-12 left-1/2 -translate-x-1/2 text-yellow-500/10 dark:text-yellow-500/15 text-8xl md:text-[12rem] font-serif leading-none mb-6 select-none z-[-1]"
          style={{ transform: `translateX(-50%) translateY(${offsetY}px)` }}
        >
          ❝
        </div>

        {/* Quote with GradientText */}
        <FadeInOnScroll direction="up" duration={1000}>
          <blockquote className="text-2xl md:text-4xl lg:text-5xl font-bold leading-snug md:leading-tight mb-8">
            <GradientText
              colors={["#EAB308", "#FBBF24", "#F59E0B", "#D97706", "#EAB308"]}
              animationSpeed={6}
              className="leading-snug md:leading-tight"
            >
              إنّ الله لا ينظر إلى صوركم وأموالكم ولكن ينظر إلى قلوبكم وأعمالكم
            </GradientText>
          </blockquote>
        </FadeInOnScroll>

        {/* Attribution */}
        <FadeInOnScroll direction="up" delay={300} distance={20}>
          <div className="flex flex-col items-center gap-2">
            <span className="block w-8 h-0.5 bg-yellow-500/30 mb-2" />
            <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg font-medium">
              — رسول الله ﷺ
            </p>
            <p className="text-zinc-500 dark:text-zinc-500 text-sm">
              رواه مسلم
            </p>
          </div>
        </FadeInOnScroll>

        {/* Decorative bottom ornament */}
        <FadeInOnScroll direction="up" delay={500} distance={20}>
          <div className="flex items-center justify-center gap-4 mt-16">
            <span className="block w-20 h-px bg-gradient-to-l from-yellow-500/30 to-transparent" />
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/30" />
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/60 shadow-[0_0_8px_rgba(234,179,8,0.5)]" />
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/30" />
            </div>
            <span className="block w-20 h-px bg-gradient-to-r from-yellow-500/30 to-transparent" />
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}
