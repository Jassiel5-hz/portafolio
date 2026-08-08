import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { SobreMi } from '../components/SobreMi'
import { Proyectos } from '../components/Proyectos'
import { Contacto } from '../components/Contacto'
import { Footer } from '../components/Footer'

export function Home() {
  return (
    <div className="page">
      <Navbar />
      <Hero />
      <SobreMi />
      <Proyectos />
      <Contacto />
      <Footer />
    </div>
  )
}
