"use client";

import SplitText from "@/components/SplitText";

interface CompanionBiographyProps {
  biography: {
    earlyLife: string;
    islam: string;
    achievements: string;
    death: string;
  };
}

export default function CompanionBiography({ biography }: CompanionBiographyProps) {
  const sections = [
    { id: "earlyLife", title: "نشأته قبل الإسلام", content: biography.earlyLife },
    { id: "islam", title: "إسلامه", content: biography.islam },
    { id: "achievements", title: "إنجازاته ومواقفه", content: biography.achievements },
    { id: "death", title: "وفاته", content: biography.death },
  ];

  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-16">
          {sections.map((section, index) => (
            <div key={section.id} className="relative pl-0 pr-8 md:pr-12">
              {/* Timeline line */}
              <div className="absolute right-0 top-2 bottom-[-4rem] w-px bg-gradient-to-b from-yellow-500/50 via-yellow-500/20 to-transparent" />
              
              {/* Timeline node */}
              <div className="absolute right-[-0.35rem] top-2 w-3 h-3 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]" />

              <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-6">
                <SplitText
                  text={section.title}
                  delay={30}
                  duration={0.8}
                  splitType="words"
                  from={{ opacity: 0, x: 20 }}
                  to={{ opacity: 1, x: 0 }}
                  tag="span"
                />
              </h2>
              
              <div className="prose prose-yellow dark:prose-invert max-w-none">
                <p className="text-zinc-700 dark:text-zinc-300 text-lg leading-loose text-justify">
                  {section.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
