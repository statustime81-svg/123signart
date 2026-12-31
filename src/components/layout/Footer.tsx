
import { Link } from "react-router";
import {
  ArrowUpRight,
  ArrowRight,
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
    subtitle: "+91 9631902929",
    icon: Phone,
    href: "tel:+919631902929",
  },
  {
    title: "WhatsApp",
    subtitle: "Chat with our team",
    icon: MessageCircle,
    href: "https://wa.me/919631902929",
  },
  {
    title: "Email Enquiry",
    subtitle: "Discuss your project",
    icon: Mail,
    href: "mailto:info@123signart.com",
  },
];

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white text-[#0D273E]">

      <style>{`
        @keyframes footerRise {
          from {
            opacity: 0;
            transform: translateY(45px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .footer-reveal {
          opacity: 0;
          animation: footerRise 0.9s cubic-bezier(.22,1,.36,1) forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .footer-reveal {
            opacity: 1;
            animation: none;
          }
        }
      `}</style>

      {/* TOP BRAND AREA — BACKGROUND IMAGE + CENTERED LOGO */}
      <div className="relative isolate overflow-hidden border-b border-[#D4AF65]/35 px-5 py-12 sm:py-14 md:px-10 md:py-16">
        {/* Footer background image */}
        <div aria-hidden="true" className="absolute inset-0 -z-20">
          <img
            src="/images/footer/footer-signage-banner.png"
            alt=""
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Dark overlay keeps all text and the logo readable */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061321]/90 via-[#071827]/78 to-[#071827]/65"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071421]/55 via-transparent to-[#071421]/30"
        />

        <div
          className="footer-reveal relative mx-auto flex max-w-[1600px] flex-col items-center text-center"
          style={{ animationDelay: "0.1s" }}
        >
          <p className="mb-3 text-[10px] font-extrabold tracking-[0.3em] text-[#F5C542] sm:text-xs sm:tracking-[0.35em]">
            CREATIVE SIGNAGE. POWERFUL BRANDING.
          </p>

          <p className="max-w-xl text-sm leading-7 text-white/85 sm:text-base">
            Transforming ideas into impactful signage and premium branding solutions.
          </p>

          {/* Centered transparent metallic logo */}
          <div className="mt-7 flex w-full justify-center sm:mt-8">
            <img
              src="/images/logo/123signart-footer-logo.png"
              alt="123SIGNART — All Work Advance Solution"
              loading="lazy"
              className="mx-auto block h-auto max-h-[118px] w-full max-w-[min(820px,92vw)] object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.55)] sm:max-h-[150px] lg:max-h-[175px]"
            />
          </div>

          <Link
            to="/contact"
            className="site-button site-button--primary group mt-7 inline-flex items-center justify-center gap-3 rounded-full border border-[#F5C542]/70 bg-[#D4AF37] px-7 py-3.5 text-[11px] font-extrabold tracking-[0.16em] text-[#071827] shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FFE08A] hover:bg-[#F5C542] hover:shadow-[0_14px_34px_rgba(212,175,55,0.28)]"
          >
            LET'S WORK TOGETHER
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>

      {/* FOOTER LINKS */}
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 px-5 py-16 sm:grid-cols-2 md:px-10 lg:grid-cols-4 lg:gap-10">

        {/* ABOUT */}
        <div
          className="footer-reveal"
          style={{ animationDelay: "0.2s" }}
        >
          <h3 className="mb-7 text-lg font-bold">About 123SIGNART</h3>

          <p className="max-w-xs text-sm leading-8 text-[#0D273E]/60">
            We transform creative ideas into impactful signage
            and premium branding solutions that help businesses
            stand out from the crowd.
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Bhagalpur%2C+Bihar%2C+India"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#A77A25] transition-colors hover:text-[#0D273E]"
          >
            <MapPin size={15} />
            Serving Bhagalpur and nearby areas
            <ArrowUpRight size={13} />
          </a>

          <Link
            to="/about"
            className="group mt-7 inline-flex items-center gap-3 text-xs font-extrabold tracking-wider transition-colors hover:text-[#B88E39]"
          >
            DISCOVER MORE
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* QUICK LINKS */}
        
{/* QUICK LINKS */}
<div
  className="footer-reveal"
  style={{ animationDelay: "0.35s" }}
>
  <h3 className="mb-7 text-lg font-bold">Quick Links</h3>

  <div className="flex flex-col gap-5">
    {quickLinks.map((item) => {
      const Icon = item.icon;

      return (
        <Link
          key={item.name}
          to={item.path}
          className="group flex w-fit items-center gap-3 text-sm text-[#0D273E]/65 transition-all duration-300 hover:translate-x-2 hover:text-[#B88E39]"
        >
          <Icon
            size={17}
            strokeWidth={1.8}
            className="shrink-0 text-[#B88E39]"
          />

          <span className="relative py-1">
            {item.name}

            <span className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#B88E39] transition-transform duration-300 ease-out group-hover:scale-x-100" />
          </span>

          <ArrowUpRight
            size={14}
            className="opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
          />
        </Link>
      );
    })}
  </div>
</div>


        {/* SERVICES */}
        <div
          className="footer-reveal"
          style={{ animationDelay: "0.5s" }}
        >
          <h3 className="mb-7 text-lg font-bold">Our Services</h3>

          <div className="flex flex-col gap-5">
            {services.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  to="/services"
                  className="group flex w-fit items-center gap-3 text-sm text-[#0D273E]/65 transition-all duration-300 hover:translate-x-2 hover:text-[#B88E39]"
                >
                  <Icon
                    size={17}
                    strokeWidth={1.8}
                    className="text-[#B88E39]"
                  />
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>

        {/* CONTACT */}
        <div
          className="footer-reveal"
          style={{ animationDelay: "0.65s" }}
        >
          <h3 className="mb-7 text-lg font-bold">Get In Touch</h3>

          <div className="flex flex-col gap-6">
            {contactItems.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.title}
                  href={item.href}
                  target={item.href.startsWith("https") ? "_blank" : undefined}
                  rel={item.href.startsWith("https") ? "noreferrer" : undefined}
                  className="group flex items-start gap-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B88E39]/30 bg-[#B88E39]/10 text-[#B88E39] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#B88E39] group-hover:text-white">
                    <Icon size={18} />
                  </span>

                  <span className="flex flex-col gap-1 pt-0.5">
                    <span className="text-sm font-bold transition-colors group-hover:text-[#B88E39]">
                      {item.title}
                    </span>
                    <span className="text-sm text-[#0D273E]/60">
                      {item.subtitle}
                    </span>
                  </span>

                  <ArrowUpRight
                    size={16}
                    className="ml-auto text-[#B88E39] opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </a>
              );
            })}
          </div>

          <div className="mt-7 flex items-start gap-3 border-t border-[#0D273E]/10 pt-5">
            <Clock3 size={18} className="mt-0.5 shrink-0 text-[#B88E39]" />
            <div>
              <p className="text-sm font-bold">Working Hours</p>
              <p className="mt-1 text-xs leading-6 text-[#0D273E]/60">
                Monday – Saturday
                <br />
                Contact us for project assistance.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-[#0D273E]/10">
        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-5 px-5 py-7 text-xs text-[#0D273E]/55 sm:flex-row sm:items-center md:px-10">
          <p>
            © {new Date().getFullYear()} 123SIGNART. All rights reserved.
          </p>

          <Link
            to="/contact"
            className="group flex w-fit items-center gap-2 font-bold text-[#0D273E] transition-colors hover:text-[#B88E39]"
          >
            LET'S CREATE SOMETHING AMAZING
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-2"
            />
          </Link>

          <p>Serving Bhagalpur, Bihar · Designed for creative brands.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
