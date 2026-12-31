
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
} from "lucide-react";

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

  const updateField = (
    field: keyof typeof formData,
    value: string
  ) => {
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

    const whatsappUrl = `https://wa.me/919631902929?text=${encodeURIComponent(message)}`;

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
    <section className="relative overflow-hidden bg-[#F8F8F6] py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-12">

        <div className="grid items-start gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">

          {/* LEFT: ENQUIRY FORM */}
          <div className="min-w-0">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-1.5 w-10 rounded-full bg-[#C49A43]" />
              <span className="text-xs font-extrabold tracking-[0.24em] text-[#A77B24]">
                GET IN TOUCH
              </span>
            </div>

            <h2 className="max-w-xl text-4xl font-bold leading-[1.12] tracking-tight text-[#0D273E] sm:text-5xl lg:text-[55px]">
              Let’s Bring Your
              <br />
              Signage Idea{" "}
              <span className="heading-script font-serif italic text-[#B88E39]">
                to Life.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#536170] md:text-[15px]">
              Share your requirements with us and our team will
              get back to you with the best solution for your brand.
            </p>

            {/* FORM CARD */}
            <form
              onSubmit={handleSubmit}
              className="mt-7 rounded-2xl border border-[#E7E5DF] bg-white p-5 shadow-[0_12px_40px_rgba(13,39,62,0.07)] sm:p-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">

                {/* NAME */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#0D273E]">
                    Your Name <span className="text-[#B88E39]">*</span>
                  </label>
                  <div className="relative">
                    <UserRound
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      className="h-12 w-full rounded-lg border border-[#D9DEE3] bg-[#FCFCFB] pl-11 pr-3 text-sm text-[#0D273E] outline-none transition-all placeholder:text-[#89939D] focus:border-[#B88E39] focus:ring-2 focus:ring-[#B88E39]/15"
                    />
                  </div>
                </div>

                {/* PHONE */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#0D273E]">
                    Phone Number <span className="text-[#B88E39]">*</span>
                  </label>
                  <div className="relative">
                    <Phone
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
                    />
                    <input
                      type="tel"
                      required
                      pattern="[0-9+\s-]{10,15}"
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      className="h-12 w-full rounded-lg border border-[#D9DEE3] bg-[#FCFCFB] pl-11 pr-3 text-sm text-[#0D273E] outline-none transition-all placeholder:text-[#89939D] focus:border-[#B88E39] focus:ring-2 focus:ring-[#B88E39]/15"
                    />
                  </div>
                </div>

                {/* EMAIL */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#0D273E]">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
                    />
                    <input
                      type="email"
                      placeholder="Enter email address"
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      className="h-12 w-full rounded-lg border border-[#D9DEE3] bg-[#FCFCFB] pl-11 pr-3 text-sm text-[#0D273E] outline-none transition-all placeholder:text-[#89939D] focus:border-[#B88E39] focus:ring-2 focus:ring-[#B88E39]/15"
                    />
                  </div>
                </div>

                {/* SERVICE */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#0D273E]">
                    Select Service <span className="text-[#B88E39]">*</span>
                  </label>
                  <div className="relative">
                    <LayoutGrid
                      size={17}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
                    />
                    <select
                      required
                      value={formData.service}
                      onChange={(e) => updateField("service", e.target.value)}
                      className="h-12 w-full appearance-none rounded-lg border border-[#D9DEE3] bg-[#FCFCFB] pl-11 pr-9 text-sm text-[#0D273E] outline-none transition-all focus:border-[#B88E39] focus:ring-2 focus:ring-[#B88E39]/15"
                    >
                      <option value="" disabled>Select a service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    <ArrowUpRight
                      size={15}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-45 text-[#64748B]"
                    />
                  </div>
                </div>
              </div>

              {/* MESSAGE */}
              <div className="mt-4">
                <label className="mb-2 block text-xs font-semibold text-[#0D273E]">
                  Tell Us About Your Requirements{" "}
                  <span className="text-[#B88E39]">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your project or requirements..."
                  value={formData.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  className="w-full resize-y rounded-lg border border-[#D9DEE3] bg-[#FCFCFB] p-4 text-sm leading-6 text-[#0D273E] outline-none transition-all placeholder:text-[#89939D] focus:border-[#B88E39] focus:ring-2 focus:ring-[#B88E39]/15"
                />
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="site-button site-button--secondary group mt-5 flex min-h-[54px] w-full items-center justify-between overflow-hidden rounded-lg bg-[#0D273E] pl-6 text-sm font-bold tracking-[0.12em] text-white transition-all duration-300 hover:bg-[#173B59]"
              >
                <span>SEND ENQUIRY</span>
                <span className="flex h-[54px] w-[65px] items-center justify-center bg-[#D5A83F] text-[#0D273E] transition-all duration-300 group-hover:w-[82px]">
                  <ArrowUpRight
                    size={23}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </button>
            </form>

            {/* BENEFITS */}
            <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
              {benefits.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex items-center gap-2">
                    <Icon
                      size={23}
                      strokeWidth={1.8}
                      className="shrink-0 text-[#B88E39]"
                    />
                    <p className="text-xs font-semibold leading-5 text-[#0D273E]">
                      {item.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: CONTACT INFORMATION */}
          <div className="min-w-0 lg:pt-1">

            <p className="text-[11px] font-bold tracking-[0.24em] text-[#A77B24]">
              CONTACT INFORMATION
            </p>

            <h3 className="mt-3 text-3xl font-bold leading-tight text-[#0D273E] sm:text-4xl">
              Let’s Connect.
            </h3>

            <p className="mt-3 max-w-md text-sm leading-6 text-[#647180]">
              Have questions? Our team is ready to discuss your
              next signage project.
            </p>

            <div className="mt-7 space-y-4">

              {/* CALL */}
              <a
                href="tel:+919631902929"
                className="group flex min-h-[100px] items-center gap-4 rounded-xl border border-[#0D273E] bg-[#0D273E] p-5 text-white shadow-[0_8px_20px_rgba(13,39,62,0.10)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#173B59]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D5A83F] text-[#0D273E]">
                  <Phone size={21} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] text-white/65">
                    Call Us
                  </span>
                  <span className="mt-1 block text-base font-bold">
                    +91 9631902929
                  </span>
                  <span className="mt-1 block text-xs text-white/65">
                    Talk to our signage experts.
                  </span>
                </span>
                <ArrowUpRight
                  size={20}
                  className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              {/* WHATSAPP */}
              <a
                href="https://wa.me/919631902929"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[100px] items-center gap-4 rounded-xl border border-[#E3E6E8] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B88E39]/50 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF7EF] text-[#15965B]">
                  <MessageCircle size={23} />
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
                  className="shrink-0 text-[#0D273E] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              {/* EMAIL */}
              <a
                href="mailto:info@123signart.com"
                className="group flex min-h-[100px] items-center gap-4 rounded-xl border border-[#E3E6E8] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B88E39]/50 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F8F2E5] text-[#B88E39]">
                  <Mail size={22} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-medium text-[#87919B]">
                    Email Enquiry
                  </span>
                  <span className="mt-1 block break-all text-base font-bold text-[#0D273E]">
                    Send Your Requirements
                  </span>
                  <span className="mt-1 block text-xs text-[#74808C]">
                    Write to us about your project.
                  </span>
                </span>
                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-[#0D273E] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              {/* HOURS */}
              <div className="flex min-h-[100px] items-center gap-4 rounded-xl border border-[#E3E6E8] bg-white p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F8F2E5] text-[#B88E39]">
                  <Clock size={22} />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-[#87919B]">
                    Working Hours
                  </p>
                  <p className="mt-1 text-base font-bold text-[#0D273E]">
                    We’re Here to Help
                  </p>
                  <p className="mt-1 text-xs text-[#74808C]">
                    Contact us to discuss your project.
                  </p>
                </div>
              </div>

              {/* BRAND STRIP */}
              <div className="flex items-center gap-3 rounded-xl border border-[#E5DFC9] bg-[#F4F1E8] p-4">
                <MapPin size={20} className="shrink-0 text-[#B88E39]" />
                <div>
                  <p className="text-xs font-bold tracking-wide text-[#0D273E]">
                    123SIGNART
                  </p>
                  <p className="mt-1 text-[11px] text-[#66717C]">
                    Premium Signage & Branding Solutions
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071827]/60 px-5 backdrop-blur-sm">
          <div className="relative w-full max-w-[420px] rounded-2xl bg-white p-8 text-center shadow-2xl">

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

            <h3 className="mt-5 text-2xl font-bold text-[#0D273E]">
              Enquiry Prepared!
            </h3>

            <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#647180]">
              Your enquiry details are ready. WhatsApp has been opened
              so you can send your requirements to our team.
            </p>

            <button
              type="button"
              onClick={() => setShowSuccess(false)}
              className="site-button site-button--secondary mt-6 w-full rounded-lg bg-[#0D273E] px-6 py-3.5 text-sm font-bold tracking-wide text-white transition hover:bg-[#173B59]"
            >
              GOT IT
            </button>
          </div>
        </div>
      )}

    </section>
  );
}
