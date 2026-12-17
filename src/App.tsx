import { SvgDefs } from './ui/SvgDefs'
import { Header } from './app/sections/Header'
import { Hero } from './app/sections/Hero'
import { Ribbon } from './app/sections/Ribbon'
import { BoothSection } from './features/booth/BoothSection'
import { Meet } from './app/sections/Meet'
import { How } from './app/sections/How'
import { Banner } from './app/sections/Banner'
import { Footer } from './app/sections/Footer'

export default function App() {
  return (
    <>
      <SvgDefs />
      <div className="wrap">
        <Header />
        <Hero />
        <Ribbon />
        <BoothSection />
        <Meet />
        <How />
        <Banner />
        <Footer />
      </div>
    </>
  )
}
