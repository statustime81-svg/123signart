import { useEffect } from 'react'
import { useLocation } from 'react-router'

import ContactHero from '../components/enquiry/ContactHero'
import ContactInfo from '../components/enquiry/ContactInfo'
import EnquiryForm from '../components/enquiry/EnquiryForm'

function Contact() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash !== '#enquiry-form') return

    const scrollToForm = () => {
      const formSection = document.getElementById('enquiry-form')

      if (formSection) {
        formSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }
    }

    const frameId = window.requestAnimationFrame(scrollToForm)

    return () => {
      window.cancelAnimationFrame(frameId)
    }
  }, [location.pathname, location.hash])

  return (
    <main className="overflow-hidden bg-white">
      <ContactHero />

      <section className="relative bg-[#F8F8F6] px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:px-20">

        <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#B88E39]/5 blur-[100px]" />

        <div className="relative mx-auto grid max-w-[1450px] items-stretch gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-9">

          <div className="h-full">
            <ContactInfo />
          </div>

          <div
            id="enquiry-form"
            className="h-full scroll-mt-24"
          >
            <EnquiryForm />
          </div>

        </div>
      </section>
    </main>
  )
}

export default Contact