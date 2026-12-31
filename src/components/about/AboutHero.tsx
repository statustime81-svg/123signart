import { ArrowDown, ArrowUpRight, Sparkles, MapPin } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { useLanguage } from "../../i18n/LanguageContext";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 38 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const translations = {
  en: {
    kicker: "About 123SIGNART",
    headingLine: "We Make ",
    headingHighlight: "Brands Visible.",
    description:
      "Creative signage, printing and branding solutions that help businesses make a strong visual impression. Based in Bhagalpur, Bihar, we serve local businesses and nearby areas.",
    exploreServices: "Explore Services",
    contactUs: "Contact Us",
    premiumFabrication: "Premium Fabrication",
    location: "Bhagalpur, Bihar",
    scrollExplore: "SCROLL TO EXPLORE",
  },
  hi: {
    kicker: "123SIGNART के बारे में",
    headingLine: "हम बनाते हैं ",
    headingHighlight: "ब्रांड्स को अलग दिखने वाला।",
    description:
      "क्रिएटिव साइनेज, प्रिंटिंग और ब्रांडिंग समाधान जो बिजनेस को एक मजबूत विज़ुअल इम्प्रेशन बनाने में मदद करते हैं। भागलपुर, बिहार में स्थित, हम स्थानीय बिजनेस और आसपास के क्षेत्रों को सेवा देते हैं।",
    exploreServices: "सेवाएं देखें",
    contactUs: "संपर्क करें",
    premiumFabrication: "प्रीमियम फैब्रिकेशन",
    location: "भागलपुर, बिहार",
    scrollExplore: "एक्सप्लोर करने के लिए स्क्रॉल करें",
  },
} as const;

function AboutHero() {
  const { language } = useLanguage();
  const t = translations[language === "hi" ? "hi" : "en"];

  return (
    <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-white px-5 pb-20 pt-32 text-[#0D273E] sm:px-10 sm:pt-36 md:px-12 lg:min-h-[620px] lg:px-20">
      {/* Soft ambient background + cream fade */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-[#B88E39]/10 blur-[130px]" />
        <div className="absolute -right-20 bottom-0 h-[380px] w-[380px] rounded-full bg-[#F5C542]/15 blur-[120px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-[#F7F3EA]" />
      </div>

      {/* Decorative gold/navy rings on right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 -z-10 hidden md:block"
      >
        <div className="h-[460px] w-[460px] rounded-full border border-[#0D273E]/8" />
        <div className="absolute inset-10 h-[380px] w-[380px] rounded-full border border-[#B88E39]/25" />
        <div className="absolute inset-24 h-[280px] w-[280px] rounded-full border border-[#B88E39]/10" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <motion.div
          key={language}
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="max-w-4xl"
        >
          {/* Kicker */}
          <motion.div
            variants={itemVariants}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-px w-9 bg-[#B88E39]" />
            <p className="text-[11px] font-extrabold uppercase tracking-[0.32em] text-[#B88E39] sm:text-xs">
              {t.kicker}
            </p>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-heading text-[clamp(2.6rem,7vw,5.4rem)] font-black leading-[1.02] tracking-tight text-[#0D273E]"
          >
            {t.headingLine}
            <span className="heading-script font-normal text-[#B88E39]">
              {t.headingHighlight}
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="font-noto-serif mt-6 max-w-2xl text-sm leading-7 text-[#4B5868] sm:text-base sm:leading-8 lg:text-lg"
          >
            {t.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/services"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5C542] px-7 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.15em] !text-[#071827] shadow-[0_12px_28px_rgba(184,142,57,0.30)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              <span className="!text-[#071827]">{t.exploreServices}</span>
              <ArrowUpRight
                size={16}
                className="!text-[#071827] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#0D273E]/25 bg-white/80 px-7 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#0D273E] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0D273E] hover:bg-[#0D273E] hover:!text-white"
            >
              <span>{t.contactUs}</span>
              <ArrowUpRight
                size={16}
                className="text-[#B88E39] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F5C542]"
              />
            </Link>
          </motion.div>

          {/* Mini trust badges */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#5B6675] sm:text-xs"
          >
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={14} className="text-[#B88E39]" />
              {t.premiumFabrication}
            </span>
            <span className="hidden h-3 w-px bg-[#0D273E]/15 sm:inline-block" />
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} className="text-[#B88E39]" />
              {t.location}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute bottom-7 right-6 z-10 hidden items-center gap-2.5 text-[10px] font-bold tracking-[0.2em] text-[#0D273E]/55 md:right-12 md:flex lg:right-20"
      >
        {t.scrollExplore}
        <ArrowDown size={15} className="animate-bounce text-[#B88E39]" />
      </motion.div>
    </section>
  );
}

export default AboutHero;