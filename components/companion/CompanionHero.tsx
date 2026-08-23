"use client";

import Image from "next/image";
import Link from "next/link";
import DepthText from "@/components/DepthText";
import ShinyText from "@/components/ShinyText";

interface CompanionHeroProps {
  name: string;
  title: string;
  image: string;
}

export default function CompanionHero({ name, title, image }: CompanionHeroProps) {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center pt-24 pb-16 overflow-hidden px-4">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-yellow-500/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-yellow-600/5 rounded-full blur-[100px] mix-blend-screen" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: "radial-gradient(circle at center, #EAB308 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        {/* Back Button */}
        <Link 
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 md:mb-16 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:bg-yellow-500/10 hover:border-yellow-500/30 hover:text-yellow-600 dark:hover:text-yellow-500 transition-all duration-300"
        >
          <svg className="w-5 h-5 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
          <span>العودة للرئيسية</span>
        </Link>

        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
          {/* Text Content */}
          <div className="flex-1 text-center md:text-right">
            <h1 className="mb-4">
              <DepthText
                text={name}
                faceColor="#EAB308"
                depthColor="#854d0e"
                depth={2}
                layers={20}
                fontSize="clamp(3rem, 8vw, 6rem)"
                fontWeight={900}
                tilt={4}
                perspective={1000}
              />
            </h1>
            <div className="text-xl md:text-3xl text-zinc-700 dark:text-zinc-300 font-light mt-4">
              <ShinyText shimmerWidth={150} speed={3} spread={4}>
                {title}
              </ShinyText>
            </div>
            <div className="mt-8 flex items-center justify-center md:justify-start gap-4">
              <span className="block w-24 h-px bg-gradient-to-l from-yellow-500/60 to-transparent" />
              <span className="text-yellow-500/60 text-xl">✦</span>
              <span className="block w-24 h-px bg-gradient-to-r from-yellow-500/60 to-transparent" />
            </div>
          </div>

          <div className="relative w-[300px] h-[300px] md:w-[484px] md:h-[484px] object-cover rounded-[2rem] perspective-1000">
            <div className="relative w-full h-full rounded-[2rem] overflow-hidden border-2 border-yellow-500/30 shadow-[0_0_50px_rgba(234,179,8,0.15)] transform hover:rotate-y-12 transition-transform duration-700">
              <Image
                src={image}
                alt={name}
                fill
                priority
                sizes="(max-width: 768px) 256px, 384px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
