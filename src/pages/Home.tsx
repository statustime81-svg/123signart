import Hero from '../components/home/Hero'
import ServicesSection from '../components/home/ServicesSection'
import WhyChooseUs from '../components/home/WhyChooseUs'
import WorkPreview from '../components/home/WorkPreview'
import OurProcess from '../components/home/OurProcess'
import FAQSection from '../components/home/FAQSection'
import ContactCTA from '../components/home/ContactCTA'
import TestimonialsSection from '../components/sections/TestimonialsSection'

function Home() {
  return (
    <>
      <Hero />

      <div id="home-next">
        <ServicesSection />
      </div>

      <WhyChooseUs />
      <WorkPreview />
      <OurProcess />

      {/* Testimonials now appear before the FAQ section. */}
      <TestimonialsSection />
      <FAQSection />
      <ContactCTA />
    </>
  )
}

export default Home
