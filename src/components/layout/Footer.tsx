import { Link } from "react-router";
import { SITE_CONTACT } from "../../data/site";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  Phone,
  MessageCircle,
  Mail,
  Clock3,
  House,
  BriefcaseBusiness,
  Images,
  Info,
  Printer,
  Layers3,
  CreditCard,
  MapPin,
  Sparkles,
} from "lucide-react";

const quickLinks = [
  { name: "Home", path: "/", icon: House },
  { name: "About Us", path: "/about", icon: Info },
  { name: "Services", path: "/services", icon: BriefcaseBusiness },
  { name: "Our Work", path: "/work", icon: Images },
  { name: "Contact", path: "/contact", icon: MessageCircle },
];

const services = [
  { name: "Flex & Digital Printing", icon: Printer },
  { name: "Acrylic Letters & Boards", icon: Layers3 },
  { name: "3D LED Letters", icon: Layers3 },
  { name: "ACP Fabrication", icon: BriefcaseBusiness },
  { name: "Laser & CNC Cutting", icon: CreditCard },
];

const contactItems = [
  {
    title: "Call Us",
    subtitle: SITE_CONTACT.phoneDisplay,
    icon: Phone,
    href: `tel:${SITE_CONTACT.phoneTel}`,
  },
  {
    title: "WhatsApp",
    subtitle: "Chat with our team",
    icon: MessageCircle,
    href: SITE_CONTACT.whatsapp,
  },
  {
    title: "Email Enquiry",
    subtitle: SITE_CONTACT.email,
    icon: Mail,
    href: SITE_CONTACT.emailLink,
  },
];

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-white text-[#0D273E]">
      <style>{`
        @keyframes footerRise {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .footer-reveal {
          opacity: 0;
          animation: footerRise 0.85s cubic-bezier(.22,1,.36,1) forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .footer-reveal {
            opacity: 1;
            animation: none;
          }
        }
      `}</style>

      {/* ── TOP BANNER (Overlay opacity 10%) ── */}
      <div className="relative isolate overflow-hidden border-b border-[#D4AF65]/10 px-5 py-12 sm:px-10 sm:py-16 md:px-10 lg:py-20">
        {/* Background image: /images/footer/b1.png */}
        <div aria-hidden="true" className="absolute inset-0 -z-20">
          <img
            src="/images/footer/b1.png"
            alt=""
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Overlay opacity reduced to 10% */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[#071827]/10"
        />

        <div
          className="footer-reveal relative mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-center"
          style={{ animationDelay: "0.1s" }}
        >
          {/* Left text block */}
          <div className="max-w-2xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[#D4AF65]" />
              <p className="text-[11px] font-extrabold tracking-[0.3em] text-[#F5C542] sm:text-xs md:text-sm">
                CREATIVE SIGNAGE. POWERFUL BRANDING.
              </p>
              <span className="h-px w-8 bg-[#D4AF65]" />
            </div>

            <h2 className="font-heading text-2xl font-black leading-tight text-white sm:text-3xl lg:text-4xl">
              Let&apos;s Build Something
              <span className="heading-script ml-2 text-[#F5C542]">
                Unforgettable.
              </span>
            </h2>

            <p className="mt-4 max-w-xl font-noto-serif text-sm leading-7 text-white/90 sm:text-base sm:leading-8">
              Transforming ideas into impactful signage and premium branding
              solutions that make your business stand out everywhere.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-bold tracking-[0.14em] text-white/90 sm:text-xs">
              <span className="inline-flex items-center gap-2">
                <Sparkles size={15} className="text-[#F5C542]" />
                PREMIUM FABRICATION
              </span>
              <span className="hidden h-3.5 w-px bg-white/40 sm:inline-block" />
              <span className="inline-flex items-center gap-2">
                <MapPin size={15} className="text-[#F5C542]" />
                BHAGALPUR, BIHAR
              </span>
            </div>
          </div>

          {/* Right CTA buttons */}
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Link
              to="/contact"
              className="site-button site-button--primary group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#F5C542]/70 bg-gradient-to-r from-[#D4AF37] to-[#F5C542] px-7 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.15em] !text-[#071827] shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              <span className="!text-[#071827]">Let&apos;s Work Together</span>
              <ArrowUpRight
                size={17}
                className="text-[#071827] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <a
              href={`tel:${SITE_CONTACT.phoneTel}`}
              style={{ color: "#ffffff" }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/50 bg-[#071827]/30 px-7 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] !text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5C542] hover:bg-white hover:!text-[#071827]"
            >
              <Phone
                size={16}
                className="text-[#F5C542] transition-colors group-hover:text-[#071827]"
              />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>

      {/* ── MAIN FOOTER GRID ──────────────────────────────── */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white via-[#FAF8F3] to-white" />
        <div className="pointer-events-none absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-[#B88E39]/8 blur-[100px]" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#F5C542]/10 blur-[100px]" />

        <div className="mx-auto max-w-[1500px] px-5 py-16 md:px-10 lg:py-20">
          {/* 4 COLUMNS */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.85fr_1fr_1.1fr] lg:gap-10">
            {/* ABOUT */}
            <div className="footer-reveal" style={{ animationDelay: "0.2s" }}>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-6 w-1 rounded-full bg-[#B88E39]" />
                <h3 className="font-heading text-lg font-black tracking-tight sm:text-xl">
                  About 123SIGNART
                </h3>
              </div>

              <p className="max-w-xs font-noto-serif text-sm leading-7 text-[#0D273E]/65">
                We transform creative ideas into impactful signage and premium
                branding solutions that help businesses stand out from the crowd.
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Bhagalpur%2C+Bihar%2C+India"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#B88E39]/25 bg-[#B88E39]/5 px-3.5 py-2 text-[11px] font-bold text-[#A77A25] transition-all duration-300 hover:border-[#B88E39]/50 hover:bg-[#B88E39]/10 hover:text-[#0D273E]"
              >
                <MapPin size={14} className="shrink-0" />
                Serving Bhagalpur, Bihar & nearby areas
                <ArrowUpRight size={13} className="shrink-0" />
              </a>

              <div className="mt-7">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#0D273E] bg-[#0D273E] px-5 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#0D273E]"
                >
                  <span className="text-white transition-colors duration-300 group-hover:text-[#0D273E]">
                    Discover More
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="text-[#F5C542] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0D273E]"
                  />
                </Link>
              </div>
            </div>

            {/* QUICK LINKS */}
            <div className="footer-reveal" style={{ animationDelay: "0.32s" }}>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-6 w-1 rounded-full bg-[#B88E39]" />
                <h3 className="font-heading text-lg font-black tracking-tight sm:text-xl">
                  Quick Links
                </h3>
              </div>

              <div className="flex flex-col gap-2.5">
                {quickLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      className="group flex w-fit items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium text-[#0D273E]/70 transition-all duration-300 hover:translate-x-1.5 hover:bg-[#B88E39]/8 hover:text-[#A77A25]"
                    >
                      <Icon
                        size={16}
                        strokeWidth={1.9}
                        className="shrink-0 text-[#B88E39]"
                      />
                      <span className="relative">
                        {item.name}
                        <span className="absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#B88E39] transition-transform duration-300 group-hover:scale-x-100" />
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* SERVICES */}
            <div className="footer-reveal" style={{ animationDelay: "0.44s" }}>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-6 w-1 rounded-full bg-[#B88E39]" />
                <h3 className="font-heading text-lg font-black tracking-tight sm:text-xl">
                  Our Services
                </h3>
              </div>

              <div className="flex flex-col gap-2.5">
                {services.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.name}
                      to="/services"
                      className="group flex w-fit items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium text-[#0D273E]/70 transition-all duration-300 hover:translate-x-1.5 hover:bg-[#B88E39]/8 hover:text-[#A77A25]"
                    >
                      <Icon
                        size={16}
                        strokeWidth={1.9}
                        className="shrink-0 text-[#B88E39]"
                      />
                      <span>{item.name}</span>
                      <ArrowUpRight
                        size={14}
                        className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* CONTACT */}
            <div className="footer-reveal" style={{ animationDelay: "0.56s" }}>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-6 w-1 rounded-full bg-[#B88E39]" />
                <h3 className="font-heading text-lg font-black tracking-tight sm:text-xl">
                  Get In Touch
                </h3>
              </div>

              <div className="flex flex-col gap-3.5">
                {contactItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.title}
                      href={item.href}
                      target={item.href.startsWith("https") ? "_blank" : undefined}
                      rel={item.href.startsWith("https") ? "noreferrer" : undefined}
                      className="group flex items-center gap-3.5 rounded-xl border border-[#0D273E]/8 bg-white/85 p-3.5 shadow-[0_4px_18px_rgba(13,39,62,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B88E39]/35 hover:shadow-[0_10px_25px_rgba(13,39,62,0.08)]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#B88E39]/25 bg-[#B88E39]/10 text-[#B88E39] transition-all duration-300 group-hover:bg-[#B88E39] group-hover:text-white">
                        <Icon size={19} />
                      </span>

                      <span className="flex min-w-0 flex-col">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#0D273E] transition-colors group-hover:text-[#A77A25]">
                          {item.title}
                        </span>
                        <span className="truncate text-xs text-[#0D273E]/60">
                          {item.subtitle}
                        </span>
                      </span>

                      <ArrowUpRight
                        size={16}
                        className="ml-auto shrink-0 text-[#B88E39] opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ── 3 CARDS STRIP: LOGO | WORKING HOURS | ADDRESS ── */}
          <div
            className="footer-reveal mt-12 border-t border-[#0D273E]/10 pt-8 lg:mt-14"
            style={{ animationDelay: "0.68s" }}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6">
              {/* 1. LOGO CARD */}
              <Link
                to="/"
                aria-label="123SIGNART Home"
                className="group flex min-h-[135px] flex-col items-center justify-center rounded-2xl border border-[#B88E39]/25 bg-gradient-to-br from-white via-[#FBF8F1] to-[#F3ECDD] px-6 py-5 text-center shadow-[0_8px_24px_rgba(13,39,62,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B88E39]/50 hover:shadow-[0_14px_30px_rgba(13,39,62,0.11)]"
              >
                <img
                  src="/images/logo/123signart-footer-logo.png"
                  alt="123SIGNART — All Work Advance Solution"
                  loading="lazy"
                  className="h-14 w-auto max-w-[230px] object-contain drop-shadow-[0_4px_10px_rgba(13,39,62,0.16)] transition-transform duration-500 group-hover:scale-105 sm:h-16"
                />
                <span className="mt-2.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0D273E]/50">
                  All Work Advance Solution
                </span>
              </Link>

              {/* 2. WORKING HOURS CARD */}
              <div className="flex min-h-[135px] items-center gap-4 rounded-2xl border border-[#0D273E]/10 bg-[#F8F5EE] px-5 py-5 shadow-[0_8px_24px_rgba(13,39,62,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B88E39]/40 hover:shadow-[0_14px_30px_rgba(13,39,62,0.09)]">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#B88E39]/30 bg-[#B88E39]/10 text-[#B88E39]">
                  <Clock3 size={21} />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#0D273E]">
                    Working Hours
                  </p>
                  <p className="mt-1.5 text-xs leading-6 text-[#0D273E]/65">
                    Monday – Saturday
                    <br />
                    Contact us for project assistance.
                  </p>
                </div>
              </div>

              {/* 3. ADDRESS CARD */}
              <a
                href={SITE_CONTACT.mapSearch}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[135px] items-center gap-4 rounded-2xl border border-[#0D273E]/10 bg-[#F8F5EE] px-5 py-5 shadow-[0_8px_24px_rgba(13,39,62,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B88E39]/40 hover:shadow-[0_14px_30px_rgba(13,39,62,0.09)]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#B88E39]/30 bg-[#B88E39]/10 text-[#B88E39] transition-all duration-300 group-hover:bg-[#B88E39] group-hover:text-white">
                  <MapPin size={21} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#0D273E] transition-colors group-hover:text-[#A77A25]">
                    Our Location
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-[#0D273E]/65">
                    {SITE_CONTACT.address}
                  </p>
                </div>
                <ArrowUpRight
                  size={17}
                  className="shrink-0 text-[#B88E39] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── BOTTOM BAR ────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-[#071827] text-white">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF65]/60 to-transparent" />

        <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-5 px-5 py-6 text-[11px] text-white/65 sm:flex-row md:px-10">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()}{" "}
            <span className="font-bold text-[#F5C542]">123SIGNART</span>. All rights reserved.
          </p>

          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:text-[#F5C542]"
          >
            Let's Create Something Amazing
            <ArrowRight
              size={15}
              className="text-[#F5C542] transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </Link>

          <div className="flex items-center gap-4">
            <p className="hidden sm:block">Based in Bhagalpur, Bihar</p>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#071827]"
            >
              <ArrowUp
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;