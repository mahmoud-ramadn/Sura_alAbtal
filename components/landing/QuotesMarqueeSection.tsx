"use client";

import InfiniteScroll from "@/components/InfiniteScroll";

const quotes = [
  { text: "احرص على الموت توهب لك الحياة", author: "أبو بكر الصديق" },
  { text: "نحن قوم أعزنا الله بالإسلام", author: "عمر بن الخطاب" },
  { text: "لو طهرت قلوبكم ما شبعتم من كلام ربكم", author: "عثمان بن عفان" },
  { text: "قيمة كل امرئ ما يحسنه", author: "علي بن أبي طالب" },
  { text: "فلا نامت أعين الجبناء", author: "خالد بن الوليد" },
  { text: "أحدٌ أحد", author: "بلال بن رباح" },
  { text: "أنا أسد الله وأسد رسوله", author: "حمزة بن عبد المطلب" },
  { text: "متى استعبدتم الناس وقد ولدتهم أمهاتهم أحراراً؟", author: "عمر بن الخطاب" },
  { text: "الناس أعداء ما جهلوا", author: "علي بن أبي طالب" },
];

export default function QuotesMarqueeSection() {
  return (
    <section className="relative py-12 md:py-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/[0.03] via-transparent to-yellow-500/[0.03]" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-yellow-500/25 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-yellow-500/25 to-transparent" />

      {/* Row 1 - Left */}
      <div className="mb-6">
        <InfiniteScroll speed={45} direction="left" pauseOnHover>
          {quotes.map((q, i) => (
            <div key={i} className="flex items-center gap-8 px-4 shrink-0">
              <span className="text-yellow-500/20 text-lg select-none">❖</span>
              <blockquote className="text-lg md:text-xl font-bold text-zinc-700 dark:text-zinc-300 whitespace-nowrap">
                &ldquo;{q.text}&rdquo;
              </blockquote>
              <span className="text-xs text-yellow-600 dark:text-yellow-500/70 whitespace-nowrap font-medium">
                — {q.author}
              </span>
            </div>
          ))}
        </InfiniteScroll>
      </div>

      {/* Row 2 - Right */}
      <div>
        <InfiniteScroll speed={55} direction="right" pauseOnHover>
          {[...quotes].reverse().map((q, i) => (
            <div key={i} className="flex items-center gap-8 px-4 shrink-0">
              <span className="text-yellow-500/20 text-lg select-none">❖</span>
              <blockquote className="text-base md:text-lg font-medium text-zinc-500 dark:text-zinc-500 whitespace-nowrap italic">
                &ldquo;{q.text}&rdquo;
              </blockquote>
              <span className="text-xs text-yellow-600/60 dark:text-yellow-500/50 whitespace-nowrap">
                — {q.author}
              </span>
            </div>
          ))}
        </InfiniteScroll>
      </div>
    </section>
  );
}
