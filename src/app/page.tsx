import Navbar from '@/components/Navbar'
import BackgroundVideo from '@/components/BackgroundVideo'
import Hero from '@/components/Hero'
import Work from '@/components/Work'
import Services from '@/components/Services'
import Testimonials from '@/components/Testimonials'
import Footer from '@/components/Footer'
import ThemeToggle from '@/components/ThemeToggle'

export default function Home() {
  return (
    <>
      <Navbar />
      <ThemeToggle />
      <main className="relative">
        <BackgroundVideo />
        <Hero />
        {/* The Grid-Break: Using the blueprint logic */}
        <section className="blueprint-grid">
           <Work />
        </section>
        <Services />
        <Testimonials />
      </main>
      <Footer />
    </>
  )
}