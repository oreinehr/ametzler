import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Valores from "./components/Valores"
import Projects from "./components/Project"
import Gallery from "./components/Gallery"
import Areas from "./components/Areas"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Valores />
      <Gallery />
      <Areas />
      <Contact />
      <Footer />
    </>
  )
}