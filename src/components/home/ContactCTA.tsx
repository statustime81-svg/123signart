import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  UserRound,
  LayoutGrid,
  CheckCircle2,
  X,
  Zap,
  ShieldCheck,
  Layers3,
  Handshake,
  ExternalLink,
} from "lucide-react";
import { SITE_CONTACT } from "../../data/site";

const services = [
  "Flex & Digital Printing",
  "Banner Printing",
  "Acrylic Letters & Boards",
  "3D LED Letters",
  "Glow Sign Boards",
  "ACP Fabrication & Elevation",
  "Neon Signs",
  "Metal & Steel Letters",
  "Vinyl Printing",
  "Visiting Cards",
  "Name Plates",
  "Laser & CNC Cutting",
  "Other Requirements",
];

export default function ContactCTA() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = `
Hello 123SIGNART!

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Service: ${formData.service}

Requirements:
${formData.message}
    `;

    const whatsappUrl = `${SITE_CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setShowSuccess(true);

    setFormData({
      name: "",
      phone: "",
      email: "",
      service: "",
      message: "",
    });
  };

  const benefits = [
    { icon: Zap, title: "Quick Response" },
    { icon: ShieldCheck, title: "Project Consultation" },
    { icon: Layers3, title: "Custom Solutions" },
    { icon: Handshake, title: "Expert Support" },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-[#FAF8F3] py-16 text-[#0D273E] md:py-20 lg:py-24">
      {/* Soft ambient gold glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#B88E39]/10 blur-[120px]" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#F5C542]/12 blur-[130px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-[#FAF8F3] to-white" />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid items-start gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          {/* ── LEFT: HEADING + FORM ─────────────────────── */}
          <div className="min-w-0">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[3px] w-9 rounded-full bg-[#B88E39]" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#A77B24]">
                GET IN TOUCH
              </span>
            </div>

            <h2 className="font-heading max-w-xl text-4xl font-black leading-[1.08] tracking-tight text-[#0D273E] sm:text-5xl lg:text-[54px]">
              Let&apos;s Bring Your
              <br />
              Signage Idea{" "}
              <span className="heading-script font-normal text-[#B88E39]">
                to Life.
              </span>
            </h2>

            <p className="font-noto-serif mt-4 max-w-lg text-sm leading-7 text-[#536170] md:text-[15px]">
              Share your requirements with us and our team will get back to you
              with the best solution for your brand.
            </p>

            {/* FORM CARD */}
            <form
              onSubmit={handleSubmit}
              className="mt-8 rounded-2xl border border-[#E7E2D6] bg-white p-5 shadow-[0_18px_50px_-15px_rgba(13,39,62,0.10)] sm:p-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {/* NAME */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-[#0D273E]">
                    Your Name <span className="text-[#B88E39]">*</span>
                  </label>
                  <div className="relative">
                    <UserRound
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7B8794]"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      className="h-12 w-full rounded-xl border border-[#DCE1E6] bg-[#FCFBF8] pl-11 pr-3 text-sm text-[#0D273E] outline-none transition-all placeholder:text-[#939DA7] focus:border-[#B88E39] focus:bg-white focus:ring-2 focus:ring-[#B88E39]/15"
                    />
                  </div>
                </div>

                {/* PHONE */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-[#0D273E]">
                    Phone Number <span className="text-[#B88E39]">*</span>
                  </label>
                  <div className="relative">
                    <Phone
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7B8794]"
                    />
                    <input
                      type="tel"
                      required
                      pattern="[0-9+\s-]{10,15}"
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      className="h-12 w-full rounded-xl border border-[#DCE1E6] bg-[#FCFBF8] pl-11 pr-3 text-sm text-[#0D273E] outline-none transition-all placeholder:text-[#939DA7] focus:border-[#B88E39] focus:bg-white focus:ring-2 focus:ring-[#B88E39]/15"
                    />
                  </div>
                </div>

                {/* EMAIL */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-[#0D273E]">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7B8794]"
                    />
                    <input
                      type="email"
                      placeholder="Enter email address"
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      className="h-12 w-full rounded-xl border border-[#DCE1E6] bg-[#FCFBF8] pl-11 pr-3 text-sm text-[#0D273E] outline-none transition-all placeholder:text-[#939DA7] focus:border-[#B88E39] focus:bg-white focus:ring-2 focus:ring-[#B88E39]/15"
                    />
                  </div>
                </div>

                {/* SERVICE */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-[#0D273E]">
                    Select Service <span className="text-[#B88E39]">*</span>
                  </label>
                  <div className="relative">
                    <LayoutGrid
                      size={17}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#7B8794]"
                    />
                    <select
                      required
                      value={formData.service}
                      onChange={(e) => updateField("service", e.target.value)}
                      className="h-12 w-full appearance-none rounded-xl border border-[#DCE1E6] bg-[#FCFBF8] pl-11 pr-10 text-sm text-[#0D273E] outline-none transition-all focus:border-[#B88E39] focus:bg-white focus:ring-2 focus:ring-[#B88E39]/15"
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    <ArrowUpRight
                      size={15}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-45 text-[#7B8794]"
                    />
                  </div>
                </div>
              </div>

              {/* MESSAGE */}
              <div className="mt-4">
                <label className="mb-2 block text-xs font-bold text-[#0D273E]">
                  Tell Us About Your Requirements{" "}
                  <span className="text-[#B88E39]">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your project or requirements..."
                  value={formData.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  className="w-full resize-y rounded-xl border border-[#DCE1E6] bg-[#FCFBF8] p-4 text-sm leading-6 text-[#0D273E] outline-none transition-all placeholder:text-[#939DA7] focus:border-[#B88E39] focus:bg-white focus:ring-2 focus:ring-[#B88E39]/15"
                />
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="group mt-5 flex min-h-[54px] w-full items-center justify-between overflow-hidden rounded-full bg-[#0D273E] pl-7 text-xs font-extrabold uppercase tracking-[0.16em] !text-white shadow-[0_10px_28px_rgba(13,39,62,0.20)] transition-all duration-300 hover:bg-[#163754]"
              >
                <span className="!text-white">Send Enquiry</span>
                <span className="mr-1 flex h-[44px] w-[56px] items-center justify-center rounded-full bg-[#D5A83F] !text-[#0D273E] transition-all duration-300 group-hover:w-[64px] group-hover:brightness-110">
                  <ArrowUpRight
                    size={21}
                    className="!text-[#0D273E] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </button>
            </form>

            {/* BENEFITS STRIP */}
            <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-4">
              {benefits.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#B88E39]/25 bg-[#B88E39]/10 text-[#B88E39]">
                      <Icon size={16} strokeWidth={1.9} />
                    </span>
                    <p className="text-xs font-bold leading-4 text-[#0D273E]">
                      {item.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── RIGHT: CONTACT INFORMATION ───────────────── */}
          <div className="min-w-0 lg:pt-1">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#A77B24]">
              CONTACT INFORMATION
            </p>

            <h3 className="font-heading mt-3 text-3xl font-black leading-tight text-[#0D273E] sm:text-4xl">
              Let&apos;s Connect.
            </h3>

            <p className="font-noto-serif mt-3 max-w-md text-sm leading-7 text-[#5B6675]">
              Have questions? Our team is ready to discuss your next signage
              project.
            </p>

            <div className="mt-7 space-y-4">
              {/* CALL — FEATURED NAVY CARD */}
              <a
                href={`tel:${SITE_CONTACT.phoneTel}`}
                className="group flex min-h-[104px] items-center gap-4 rounded-2xl border border-[#0D273E] bg-[#0D273E] p-5 !text-white shadow-[0_14px_35px_rgba(13,39,62,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#163754]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D5A83F] !text-[#0D273E]">
                  <Phone size={21} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-medium text-white/70">
                    Call Us
                  </span>
                  <span
                    className="mt-1 block text-base font-bold !text-white"
                    style={{ color: "#FFFFFF", WebkitTextFillColor: "#FFFFFF" }}
                  >
                    {SITE_CONTACT.phoneDisplay}
                  </span>
                  <span className="mt-1 block text-xs text-white/70">
                    Talk to our signage experts.
                  </span>
                </span>
                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-[#F5C542] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              {/* WHATSAPP */}
              <a
                href={SITE_CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[104px] items-center gap-4 rounded-2xl border border-[#E6E3DA] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B88E39]/50 hover:shadow-[0_14px_35px_rgba(13,39,62,0.08)]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF7EF] text-[#15965B]">
                  <MessageCircle size={22} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-medium text-[#87919B]">
                    Chat on WhatsApp
                  </span>
                  <span className="mt-1 block text-base font-bold text-[#0D273E]">
                    Get Instant Response
                  </span>
                  <span className="mt-1 block text-xs text-[#74808C]">
                    Share your project details directly.
                  </span>
                </span>
                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-[#0D273E] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              {/* EMAIL */}
              <a
                href={SITE_CONTACT.emailLink}
                className="group flex min-h-[104px] items-center gap-4 rounded-2xl border border-[#E6E3DA] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B88E39]/50 hover:shadow-[0_14px_35px_rgba(13,39,62,0.08)]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F8F2E5] text-[#B88E39]">
                  <Mail size={21} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-medium text-[#87919B]">
                    Email Enquiry
                  </span>
                  <span className="mt-1 block break-all text-base font-bold text-[#0D273E]">
                    {SITE_CONTACT.email}
                  </span>
                  <span className="mt-1 block text-xs text-[#74808C]">
                    Write to us about your project.
                  </span>
                </span>
                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-[#0D273E] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              {/* HOURS */}
              <div className="flex min-h-[104px] items-center gap-4 rounded-2xl border border-[#E6E3DA] bg-white p-5 shadow-[0_8px_24px_rgba(13,39,62,0.04)]">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F8F2E5] text-[#B88E39]">
                  <Clock size={21} />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-[#87919B]">
                    Working Hours
                  </p>
                  <p className="mt-1 text-base font-bold text-[#0D273E]">
                    We&apos;re Here to Help
                  </p>
                  <p className="mt-1 text-xs text-[#74808C]">
                    Contact us to discuss your project.
                  </p>
                </div>
              </div>

              {/* BRAND / LOCATION STRIP */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Bhagalpur%2C+Bihar%2C+India"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-2xl border border-[#E5DFC9] bg-[#F4F1E8] p-4 transition-all duration-300 hover:border-[#B88E39]/50 hover:bg-[#F1ECDD]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#B88E39] shadow-sm">
                  <MapPin size={19} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-extrabold tracking-wide text-[#0D273E]">
                    123SIGNART
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#66717C]">
                    Premium Signage &amp; Branding Solutions · Bhagalpur, Bihar
                  </p>
                </div>
                <ExternalLink
                  size={16}
                  className="shrink-0 text-[#B88E39] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071827]/60 px-5 backdrop-blur-sm">
          <div className="relative w-full max-w-[420px] rounded-2xl border border-[#E7E2D6] bg-white p-8 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setShowSuccess(false)}
              aria-label="Close popup"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] transition hover:bg-gray-100 hover:text-[#0D273E]"
            >
              <X size={19} />
            </button>

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF7EF] text-[#15965B]">
              <CheckCircle2 size={34} />
            </div>

            <h3 className="font-heading mt-5 text-2xl font-black text-[#0D273E]">
              Enquiry Prepared!
            </h3>

            <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#647180]">
              Your enquiry details are ready. WhatsApp has been opened so you can
              send your requirements to our team.
            </p>

            <button
              type="button"
              onClick={() => setShowSuccess(false)}
              className="mt-6 w-full rounded-full bg-[#0D273E] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] !text-white transition hover:bg-[#163754]"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </section>
  );
}