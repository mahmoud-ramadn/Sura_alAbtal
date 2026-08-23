import Image from "next/image";
import { ThemeToggle } from "@/components/ThemeToggle";

const navLinks = [
  { label: "الرئيسية", href: "#" },
  { label: "عن الموقع", href: "#about" },
  { label: "الصحابة", href: "#characters-gallery" },
  { label: "رحلة التاريخ", href: "#timeline" },
];

export default function FooterSection() {
  return (
    <footer className="relative pt-16 pb-8 px-4 overflow-hidden bg-slate-50 dark:bg-transparent transition-colors duration-300">
      {/* Top border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-yellow-500/50 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 bg-white/50 dark:bg-black/50 rounded-full border border-yellow-500/20 flex items-center justify-center overflow-hidden">
                <Image
                  src="/logoone.png"
                  alt="سير الأبطال"
                  fill
                  className="object-cover p-1.5 drop-shadow-[0_0_8px_rgba(234,179,8,0.3)]"
                />
              </div>
              <span className="text-xl font-bold text-zinc-900 dark:text-white">سير الأبطال</span>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm text-center md:text-right leading-relaxed max-w-sm">
              موقع يُخلّد سير الصحابة الكرام ويُقدّم قصصهم الملهمة بأسلوب عصري
              يليق بعظمتهم، لنستلهم من مسيرتهم الدروس والعبر.
            </p>
          </div>

          {/* Quick links */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <h4 className="text-yellow-600 dark:text-yellow-500/90 font-bold text-sm mb-2">
              روابط سريعة
            </h4>
            <div className="flex flex-col gap-2 items-center md:items-start">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-zinc-600 dark:text-zinc-400 text-sm hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors duration-300 flex items-center gap-1 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/0 group-hover:bg-yellow-500/50 transition-colors" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact / Social */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <h4 className="text-yellow-600 dark:text-yellow-500/90 font-bold text-sm mb-2">
              تواصل معنا
            </h4>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm">
              نسعد بتواصلكم واقتراحاتكم
            </p>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex gap-3">
                {/* Social icons */}
                {["𝕏", "📧", "💬"].map((icon, i) => (
                  <button
                    key={i}
                    className="w-9 h-9 rounded-full bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:bg-yellow-50 dark:hover:bg-yellow-500/10 hover:border-yellow-500/30 hover:text-yellow-600 dark:hover:text-yellow-500 hover:shadow-[0_0_10px_rgba(234,179,8,0.2)] transition-all duration-300 cursor-pointer"
                  >
                    <span className="text-sm">{icon}</span>
                  </button>
                ))}
              </div>
              <div className="w-px h-6 bg-black/10 dark:bg-white/10 mx-1" />
              <ThemeToggle />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-black/5 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-zinc-500 dark:text-zinc-500 text-xs">
            © {new Date().getFullYear()} سير الأبطال — جميع الحقوق محفوظة
          </p>
          <p className="text-zinc-500 dark:text-zinc-500 text-xs flex items-center gap-1">
            صُنع بـ <span className="text-red-500">❤️</span> لخدمة سير الصحابة الكرام
          </p>
        </div>
      </div>
    </footer>
  );
}
