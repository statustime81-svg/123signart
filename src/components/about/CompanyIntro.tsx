import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { useLanguage } from "../../i18n/LanguageContext";

const leftContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const leftItem = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const translations = {
  en: {
    kicker: "Who We Are",
    headingLine: "Creativity Meets",
    headingHighlight: " Craftsmanship.",
    para1:
      "123SIGNART focuses on signage, digital printing and customised branding solutions for businesses.",
    para2:
      "From attractive sign boards to acrylic letters and customised displays, our goal is to turn business identity into impactful visual communication.",
    cta: "LET'S WORK TOGETHER",
    approachKicker: "OUR APPROACH",
    design: "Design.",
    create: "Create.",
    deliver: "Deliver.",
    approachDesc:
      "Bringing ideas to life through creative signage and customised branding solutions.",
  },
  hi: {
    kicker: "हम कौन हैं",
    headingLine: "क्रिएटिविटी मिलती है",
    headingHighlight: " कारीगरी से।",
    para1:
      "123SIGNART बिजनेस के लिए साइनेज, डिजिटल प्रिंटिंग और कस्टमाइज़्ड ब्रांडिंग समाधानों पर केंद्रित है।",
    para2:
      "आकर्षक साइन बोर्ड से लेकर एक्रिलिक लेटर्स और कस्टमाइज़्ड डिस्प्ले तक, हमारा लक्ष्य बिजनेस पहचान को प्रभावशाली विज़ुअल कम्युनिकेशन में बदलना है।",
    cta: "आइए साथ काम करें",
    approachKicker: "हमारा दृष्टिकोण",
    design: "डिज़ाइन।",
    create: "क्रिएट।",
    deliver: "डिलीवर।",
    approachDesc:
      "क्रिएटिव साइनेज और कस्टमाइज़्ड ब्रांडिंग समाधानों के माध्यम से विचारों को जीवन में उतारना।",
  },
} as const;

function CompanyIntro() {
  const { language } = useLanguage();
  const t = translations[language === "hi" ? "hi" : "en"];

  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 text-[#0D273E] sm:px-10 md:px-12 md:py-28 lg:px-20">
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 lg:grid-cols-2 lg:gap-16">
        {/* Left Content */}
        <motion.div
          key={`left-${language}`}
          variants={leftContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div
            variants={leftItem}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#B88E39]" />
            <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-[#B88E39] sm:text-xs">
              {t.kicker}
            </p>
          </motion.div>

          <motion.h2
            variants={leftItem}
            className="font-heading text-4xl font-black leading-[1.08] text-[#0D273E] md:text-6xl"
          >
            {t.headingLine}
            <span className="heading-script font-normal text-[#B88E39]">
              {t.headingHighlight}
            </span>
          </motion.h2>

          <motion.p
            variants={leftItem}
            className="font-noto-serif mt-7 text-sm leading-8 text-[#536170] sm:text-base"
          >
            {t.para1}
          </motion.p>

          <motion.p
            variants={leftItem}
            className="font-noto-serif mt-4 text-sm leading-8 text-[#536170] sm:text-base"
          >
            {t.para2}
          </motion.p>

          <motion.div variants={leftItem} className="mt-9">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#0D273E] px-7 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.15em] !text-white shadow-[0_10px_28px_rgba(13,39,62,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5C542] hover:bg-[#F5C542] hover:!text-[#0D273E]"
            >
              <span className="transition-colors group-hover:text-[#0D273E]">
                {t.cta}
              </span>
              <ArrowUpRight
                size={18}
                className="text-[#F5C542] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0D273E]"
              />
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          key={`right-${language}`}
          initial={{ opacity: 0, y: 55, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="pointer-events-none absolute -inset-4 rounded-[2.2rem] bg-gradient-to-br from-[#B88E39]/20 via-transparent to-[#F5C542]/15 blur-2xl" />

          <div className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-2xl border border-[#B88E39]/25 bg-gradient-to-br from-[#0D273E] via-[#0A2035] to-[#071827] p-8 text-white shadow-[0_30px_70px_-22px_rgba(10,22,40,0.55)] transition-all duration-500 hover:-translate-y-1 md:p-12">
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full border border-[#B88E39]/30 transition-transform duration-700 group-hover:scale-105" />
            <div className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 rounded-full border border-[#F5C542]/20" />

            <div className="relative z-10">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-[#F5C542]">
                {t.approachKicker}
              </p>

              <h3 className="font-heading mt-8 text-4xl font-black leading-tight text-white md:text-5xl">
                {t.design}
                <br />
                {t.create}
                <br />
                <span className="heading-script font-normal text-[#F5C542]">
                  {t.deliver}
                </span>
              </h3>
            </div>

            <div className="relative z-10 mt-12 border-t border-white/15 pt-6">
              <p className="font-noto-serif text-sm leading-7 text-white/75">
                {t.approachDesc}
              </p>
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-4 -right-4 h-24 w-24 rounded-br-2xl border-b-4 border-r-4 border-[#B88E39]" />
        </motion.div>
      </div>
    </section>
  );
}

export default CompanyIntro;