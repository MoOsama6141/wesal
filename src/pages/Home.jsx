import FAQ from '../components/FAQ'
import FinalCTA from '../components/FinalCTA'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import InvitationGallery from '../components/InvitationGallery'
import Navbar from '../components/Navbar'
import Testimonials from '../components/Testimonials'
import WhatsAppButton from '../components/WhatsAppButton'
import WhyChooseUs from '../components/WhyChooseUs'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <InvitationGallery />
        <HowItWorks />
        <WhyChooseUs />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
