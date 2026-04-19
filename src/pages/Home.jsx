import Navbar from '../components/layout/Navbar'
import Hero from '../components/sections/Hero'
import Services from '../components/sections/Services'
import BookingForm from '../components/sections/BookingForm'
import About from '../components/sections/About'
import Footer from '../components/layout/Footer'

function Home() {
  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <BookingForm />
      <About />
      <Footer />
    </main>
  )
}

export default Home
