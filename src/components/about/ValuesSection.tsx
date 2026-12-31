import { Lightbulb, Target, Award, Layers3 } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../../i18n/LanguageContext";

const valueIcons = [Lightbulb, Target, Award, Layers3];

const translations = {
  en: {
    kicker: "What Drives Us",
    headingLine: "Our Values Define",
    headingHighlight: " Our Work.",
    values: [
      {
        title: "Creative Thinking",
        description:
          "We focus on creative ideas that make business signage visually distinctive.",
      },
      {
        title: "Attention to Detail",
        description:
          "Every design element matters when creating impactful visual branding.",
      },
      {
        title: "Quality Focus",
        description:
          "We aim for a professional finish across signage and printing solutions.",
      },
      {
        title: "Custom Solutions",
        description:
          "Different businesses need different signage and branding approaches.",
      },
    ],
  },
  hi: {
    kicker: "हमें क्या प्रेरित करता है",
    headingLine: "हमारे मूल्य परिभाषित करते हैं",
    headingHighlight: " हमारे काम को।",
    values: [
      {
        title: "क्रिएटिव सोच",
        description:
          "हम क्रिएटिव विचारों पर ध्यान देते हैं जो बिजनेस साइनेज को दिखने में अलग बनाते हैं।",
      },
      {
        title: "डिटेल पर ध्यान",
        description:
          "प्रभावशाली विज़ुअल ब्रांडिंग बनाते समय हर डिज़ाइन एलिमेंट महत्वपूर्ण होता है।",
      },
      {
        title: "क्वालिटी पर फोकस",
        description:
          "हम साइनेज और प्रिंटिंग समाधानों में प्रोफेशनल फिनिश का लक्ष्य रखते हैं।",
      },
      {
        title: "कस्टम समाधान",
        description:
          "अलग-अलग बिजनेस को अलग साइनेज और ब्रांडिंग दृष्टिकोण की जरूरत होती है।",
      },
    ],
  },
} as const;

function ValuesSection() {
  const { language } = useLanguage();
  const t = translations[language === "hi" ? "hi" : "en"];

  const values = t.values.map((item, index) => ({
    number: `0${index + 1}`,
    ...item,
    icon: valueIcons[index],
  }));

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FAF8F3] to-white px-5 py-20 text-[#0D273E] sm:px-10 md:px-12 md:py-28 lg:px-20">
      <div className="mx-auto max-w-[1440px]">
        {/* Section Heading */}
        <motion.div
          key={`heading-${language}`}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-3xl md:mb-16"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#B88E39]" />
            <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-[#B88E39] sm:text-xs">
              {t.kicker}
            </p>
          </div>

          <h2 className="font-heading text-4xl font-black leading-[1.06] text-[#0D273E] md:text-6xl">
            {t.headingLine}
            <span className="heading-script font-normal text-[#B88E39]">
              {t.headingHighlight}
            </span>
          </h2>
        </motion.div>

        {/* Cards Grid with Staggered Bottom Reveal */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={`${language}-${item.number}`}
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-2xl border border-[#0D273E]/10 bg-white p-8 shadow-[0_10px_35px_rgba(13,39,62,0.05)] transition-all duration-500 hover:-translate-y-2 hover:border-[#B88E39]/40 hover:bg-[#0D273E] hover:shadow-[0_24px_50px_rgba(13,39,62,0.22)]"
              >
                {/* Top gold highlight line on hover */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#D4AF37] to-[#F5C542] transition-transform duration-500 group-hover:scale-x-100" />

                {/* Top row: number + icon */}
                <div className="flex items-center justify-between">
                  <span className="font-heading text-sm font-black tracking-widest text-[#B88E39] transition-colors duration-300 group-hover:text-[#F5C542]">
                    {item.number}
                  </span>

                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#B88E39]/25 bg-[#B88E39]/10 text-[#B88E39] transition-all duration-300 group-hover:scale-110 group-hover:border-[#F5C542] group-hover:bg-[#F5C542] group-hover:text-[#0D273E]">
                    <Icon size={22} strokeWidth={1.7} />
                  </span>
                </div>

                {/* Content */}
                <div className="mt-10">
                  <h3 className="font-heading text-xl font-black text-[#0D273E] transition-colors duration-300 group-hover:text-white">
                    {item.title}
                  </h3>

                  <p className="font-noto-serif mt-3.5 text-sm leading-7 text-[#5B6675] transition-colors duration-300 group-hover:text-white/75">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ValuesSection;