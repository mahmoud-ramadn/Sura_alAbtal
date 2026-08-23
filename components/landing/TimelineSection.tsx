"use client";

import FadeInOnScroll from "@/components/FadeInOnScroll";
import ScrollFloat from "@/components/ScrollFloat";

const events = [
  {
    year: "١ ق.هـ",
    title: "إسلام السابقين الأولين",
    description:
      "أسلم أبو بكر وعلي وخديجة وبلال وآخرون، فكانوا نواة الجيل الذي غيّر التاريخ.",
    icon: "🌙",
  },
  {
    year: "١ هـ",
    title: "الهجرة النبوية",
    description:
      "هاجر النبي ﷺ وأبو بكر إلى المدينة، وبدأ عصر جديد للدولة الإسلامية.",
    icon: "🕌",
  },
  {
    year: "٢ هـ",
    title: "غزوة بدر الكبرى",
    description:
      "أول معركة فاصلة في الإسلام، انتصر فيها المسلمون وأبلى حمزة وعلي بلاءً حسناً.",
    icon: "⚔️",
  },
  {
    year: "٣ هـ",
    title: "استشهاد حمزة في أحد",
    description:
      "استشهد أسد الله حمزة بن عبد المطلب، سيد الشهداء، وحزن عليه النبي ﷺ حزناً شديداً.",
    icon: "🦁",
  },
  {
    year: "٨ هـ",
    title: "فتح مكة",
    description:
      "دخل المسلمون مكة منتصرين، وأذّن بلال فوق الكعبة، وأسلم خالد بن الوليد.",
    icon: "🏴",
  },
  {
    year: "١١ هـ",
    title: "وفاة النبي ﷺ وخلافة أبي بكر",
    description:
      "بدأ عهد الخلفاء الراشدين، وثبّت أبو بكر أركان الدولة وحارب المرتدين.",
    icon: "👑",
  },
  {
    year: "١٣-٤٠ هـ",
    title: "عصر الفتوحات الكبرى",
    description:
      "اتسعت رقعة الإسلام من فارس إلى مصر، بقيادة خالد وعمر وعثمان وعلي رضي الله عنهم.",
    icon: "🌍",
  },
];

export default function TimelineSection() {
  return (
    <section className="relative py-24 md:py-36 px-4 overflow-hidden" id="timeline">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[800px] bg-yellow-500/5 rounded-full blur-[200px]" />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-20">
          <ScrollFloat
            containerClassName="text-3xl md:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-white mb-4"
            textClassName="inline-block"
          >
            رحلة عبر التاريخ
          </ScrollFloat>
          <FadeInOnScroll delay={200}>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
              محطات خالدة في سيرة خير القرون
            </p>
          </FadeInOnScroll>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Central vertical line */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-yellow-500/30 to-transparent" />

          {/* Timeline events */}
          <div className="space-y-12 md:space-y-16">
            {events.map((event, index) => {
              // In RTL: flex-row puts the first item on the right. 
              // So index % 2 === 0 puts the card on the visual RIGHT.
              const isVisuallyRight = index % 2 === 0;

              return (
                <FadeInOnScroll
                  key={index}
                  direction={isVisuallyRight ? "right" : "left"}
                  distance={40}
                  delay={index * 80}
                >
                  <div
                    className={`relative flex items-center gap-4 md:gap-8 ${
                      isVisuallyRight
                        ? "flex-row"
                        : "flex-row-reverse"
                    }`}
                  >
                    {/* Content card */}
                    <div
                      className={`flex-1 p-5 md:p-6 rounded-2xl border border-yellow-500/10 dark:border-yellow-500/15 bg-white/60 dark:bg-black/40 backdrop-blur-sm hover:border-yellow-500/25 dark:hover:border-yellow-500/25 transition-all duration-500 group ${
                        isVisuallyRight ? "md:text-left" : "md:text-right"
                      }`}
                    >
                      <div className={`flex items-center gap-3 mb-2 ${isVisuallyRight ? "md:justify-end" : "md:justify-start"}`}>
                        <span className="text-2xl">{event.icon}</span>
                        <span className="text-xs font-bold text-yellow-600 dark:text-yellow-500 bg-yellow-500/10 px-3 py-1 rounded-full">
                          {event.year}
                        </span>
                      </div>
                      <h3 className="text-lg md:text-xl font-bold text-zinc-900 dark:text-white mb-2 group-hover:text-yellow-600 dark:group-hover:text-yellow-500 transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                        {event.description}
                      </p>
                    </div>

                    {/* Center dot */}
                    <div className="absolute left-1/2 -translate-x-1/2 flex-shrink-0 hidden md:block">
                      <div className="relative">
                        <div className="w-4 h-4 rounded-full bg-yellow-500 border-4 border-background shadow-[0_0_12px_rgba(234,179,8,0.4)]" />
                        <div className="absolute inset-0 w-4 h-4 rounded-full bg-yellow-500/40 animate-ping" />
                      </div>
                    </div>

                    {/* Spacer for the other side */}
                    <div className="flex-1 hidden md:block" />
                  </div>
                </FadeInOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
