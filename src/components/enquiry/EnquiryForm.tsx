import { useState, type ChangeEvent, type FormEvent } from 'react'
import {
  Send,
  CheckCircle2,
  AlertCircle,
  UserRound,
  Phone,
  Wrench,
  Ruler,
  MessageSquareText,
  ArrowUpRight,
} from 'lucide-react'
import { createEnquiry } from '../../services/enquiryService'
import { useLanguage } from '../../i18n/LanguageContext'

const initialForm = {
  name: '',
  phone: '',
  service: '',
  size: '',
  message: '',
}

const serviceOptions = [
  'Flex & Digital Printing',
  'Banner Printing',
  'Acrylic Letters & Boards',
  '3D LED Letters',
  'Glow Sign Boards',
  'ACP Fabrication & Elevation',
  'Neon Signs',
  'Metal & Steel Letters',
  'Vinyl Printing',
  'Visiting Cards',
  'Name Plates',
  'Laser Cutting',
  'CNC Cutting',
  'Radium Cutting',
  '2D & 3D Digital Boards',
  'Other',
]

const hiServiceMap: Record<string, string> = {
  'Flex & Digital Printing': 'फ्लेक्स और डिजिटल प्रिंटिंग',
  'Banner Printing': 'बैनर प्रिंटिंग',
  'Acrylic Letters & Boards': 'एक्रिलिक लेटर्स और बोर्ड्स',
  '3D LED Letters': '3D LED लेटर्स',
  'Glow Sign Boards': 'ग्लो साइन बोर्ड्स',
  'ACP Fabrication & Elevation': 'ACP फैब्रिकेशन और एलिवेशन',
  'Neon Signs': 'नियॉन साइन्स',
  'Metal & Steel Letters': 'मेटल और स्टील लेटर्स',
  'Vinyl Printing': 'विनाइल प्रिंटिंग',
  'Visiting Cards': 'विजिटिंग कार्ड्स',
  'Name Plates': 'नेम प्लेट्स',
  'Laser Cutting': 'लेजर कटिंग',
  'CNC Cutting': 'CNC कटिंग',
  'Radium Cutting': 'रेडियम कटिंग',
  '2D & 3D Digital Boards': '2D और 3D डिजिटल बोर्ड्स',
  Other: 'अन्य',
}

const translations = {
  en: {
    kicker: 'PROJECT ENQUIRY',
    headingLine: 'Tell Us Your',
    headingHighlight: 'Idea.',
    subheading:
      'Share a few details about your project. Our team will connect with you to understand your requirements.',
    successTitle: 'Enquiry Submitted!',
    successDesc:
      'Your enquiry has been saved successfully. You can also share your project details directly with our team on WhatsApp.',
    continueWhatsapp: 'CONTINUE ON WHATSAPP',
    submitAnother: 'SUBMIT ANOTHER ENQUIRY',
    nameLabel: 'FULL NAME *',
    namePlaceholder: 'Enter your name',
    phoneLabel: 'PHONE NUMBER *',
    phonePlaceholder: 'Enter 10 digit number',
    serviceLabel: 'SELECT SERVICE *',
    servicePlaceholder: 'Choose a service',
    sizeLabel: 'APPROXIMATE SIZE',
    sizeOptional: '(OPTIONAL)',
    sizePlaceholder: 'Example: 10 x 5 feet',
    messageLabel: 'PROJECT DETAILS *',
    messagePlaceholder: 'Tell us about your project and requirements...',
    submitBtn: 'SEND ENQUIRY',
    submittingBtn: 'SUBMITTING...',
    secureNote:
      'Your project details will be shared securely with our team.',
    genericError: 'Something went wrong. Please try again.',
  },
  hi: {
    kicker: 'प्रोजेक्ट पूछताछ',
    headingLine: 'हमें बताएं अपना',
    headingHighlight: 'आइडिया।',
    subheading:
      'अपने प्रोजेक्ट के बारे में कुछ जानकारी साझा करें। आपकी आवश्यकताओं को समझने के लिए हमारी टीम आपसे संपर्क करेगी।',
    successTitle: 'पूछताछ सबमिट हो गई!',
    successDesc:
      'आपकी पूछताछ सफलतापूर्वक सेव हो गई है। आप अपने प्रोजेक्ट की जानकारी सीधे हमारी टीम को WhatsApp पर भी भेज सकते हैं।',
    continueWhatsapp: 'व्हाट्सएप पर जारी रखें',
    submitAnother: 'एक और पूछताछ सबमिट करें',
    nameLabel: 'पूरा नाम *',
    namePlaceholder: 'अपना नाम दर्ज करें',
    phoneLabel: 'फोन नंबर *',
    phonePlaceholder: '10 अंकों का नंबर दर्ज करें',
    serviceLabel: 'सेवा चुनें *',
    servicePlaceholder: 'एक सेवा चुनें',
    sizeLabel: 'अनुमानित आकार',
    sizeOptional: '(वैकल्पिक)',
    sizePlaceholder: 'उदाहरण: 10 x 5 फीट',
    messageLabel: 'प्रोजेक्ट विवरण *',
    messagePlaceholder: 'अपने प्रोजेक्ट और आवश्यकताओं के बारे में बताएं...',
    submitBtn: 'पूछताछ भेजें',
    submittingBtn: 'भेज रहे हैं...',
    secureNote:
      'आपके प्रोजेक्ट की जानकारी हमारी टीम के साथ सुरक्षित रूप से साझा की जाएगी।',
    genericError: 'कुछ गलत हो गया। कृपया पुनः प्रयास करें।',
  },
} as const

function EnquiryForm() {
  const { language } = useLanguage()
  const t = translations[language === 'hi' ? 'hi' : 'en']
  const isHi = language === 'hi'

  const [formData, setFormData] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [whatsappURL, setWhatsappURL] = useState('')

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setLoading(true)
    setError('')

    try {
      await createEnquiry(formData)

      const message = `
Hello 123SIGNART!

I want to enquire about a project.

Name: ${formData.name}
Phone: ${formData.phone}
Service: ${formData.service}
Size: ${formData.size || 'Not specified'}
Message: ${formData.message}
      `

      const url = `https://wa.me/919631902929?text=${encodeURIComponent(message)}`

      setWhatsappURL(url)
      setSubmitted(true)
      setFormData(initialForm)
    } catch (err) {
      console.error('Enquiry submission error:', err)

      setError(err instanceof Error ? err.message : t.genericError)
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'mt-2 w-full rounded-lg border border-slate-200 bg-[#FAFAF9] px-4 py-4 text-sm text-[#0D273E] outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#B88E39] focus:bg-white focus:ring-4 focus:ring-[#B88E39]/10'

  const labelClass =
    'flex items-center gap-2 text-xs font-bold tracking-wide text-[#0D273E]'

  return (
    <div
      id="enquiry-form"
      className="scroll-mt-28 rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_15px_55px_rgba(13,39,62,.07)] sm:p-8 md:p-10"
    >
      <div className="mb-8">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-[2px] w-9 bg-[#B88E39]" />
          <p className="text-[10px] font-extrabold tracking-[.3em] text-[#B88E39]">
            {t.kicker}
          </p>
        </div>

        <h2 className="font-heading text-3xl font-black tracking-tight text-[#0D273E] md:text-4xl">
          {t.headingLine}
          <span className="heading-script text-[#B88E39]">
            {' '}
            {t.headingHighlight}
          </span>
        </h2>

        <p className="font-noto-serif mt-3 max-w-lg text-sm leading-7 text-slate-500">
          {t.subheading}
        </p>
      </div>

      {submitted ? (
        <div className="rounded-xl border border-green-100 bg-green-50/70 px-5 py-10 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <CheckCircle2 size={34} className="text-green-600" />
          </div>

          <h3 className="font-heading mt-5 text-2xl font-black text-[#0D273E]">
            {t.successTitle}
          </h3>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
            {t.successDesc}
          </p>

          <a
            href={whatsappURL}
            target="_blank"
            rel="noopener noreferrer"
            className="site-button site-button--secondary mt-7 inline-flex items-center justify-center gap-3 rounded-full bg-green-600 px-7 py-4 text-xs font-extrabold tracking-wider !text-white transition-all duration-300 hover:-translate-y-1 hover:bg-green-700 hover:shadow-lg"
          >
            {t.continueWhatsapp}
            <ArrowUpRight size={17} />
          </a>

          <button
            type="button"
            onClick={() => {
              setSubmitted(false)
              setWhatsappURL('')
              setError('')
            }}
            className="mt-6 block w-full text-center text-xs font-bold text-[#B88E39] transition-colors hover:text-[#0D273E]"
          >
            {t.submitAnother}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>
                <UserRound size={15} className="text-[#B88E39]" />
                {t.nameLabel}
              </label>

              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t.namePlaceholder}
                minLength={2}
                maxLength={100}
                autoComplete="name"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="phone" className={labelClass}>
                <Phone size={15} className="text-[#B88E39]" />
                {t.phoneLabel}
              </label>

              <input
                id="phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder={t.phonePlaceholder}
                pattern="[0-9]{10}"
                maxLength={10}
                inputMode="numeric"
                autoComplete="tel-national"
                required
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="service" className={labelClass}>
              <Wrench size={15} className="text-[#B88E39]" />
              {t.serviceLabel}
            </label>

            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
              className={`${inputClass} cursor-pointer`}
            >
              <option value="">{t.servicePlaceholder}</option>
              {serviceOptions.map((service) => (
                <option key={service} value={service}>
                  {isHi ? hiServiceMap[service] || service : service}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="size" className={labelClass}>
              <Ruler size={15} className="text-[#B88E39]" />
              {t.sizeLabel}
              <span className="font-normal text-slate-400">
                {t.sizeOptional}
              </span>
            </label>

            <input
              id="size"
              type="text"
              name="size"
              value={formData.size}
              onChange={handleChange}
              placeholder={t.sizePlaceholder}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="message" className={labelClass}>
              <MessageSquareText size={15} className="text-[#B88E39]" />
              {t.messageLabel}
            </label>

            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder={t.messagePlaceholder}
              required
              minLength={5}
              maxLength={2000}
              rows={5}
              className={`${inputClass} resize-y`}
            />
            <p className="mt-2 text-right text-[10px] text-slate-400">
              {formData.message.length}/2000
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-lg border border-red-100 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle size={19} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="site-button site-button--secondary group flex w-full items-center justify-center gap-3 rounded-full bg-[#0D273E] px-6 py-5 text-xs font-extrabold tracking-[.16em] !text-white shadow-lg shadow-[#0D273E]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#B88E39] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {loading ? t.submittingBtn : t.submitBtn}

            {!loading && (
              <Send
                size={17}
                className="text-white transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#D4AF37]"
              />
            )}
          </button>

          <p className="text-center text-[10px] leading-5 text-slate-400">
            {t.secureNote}
          </p>
        </form>
      )}
    </div>
  )
}

export default EnquiryForm