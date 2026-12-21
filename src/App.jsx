import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import WhyOrganic from './components/WhyOrganic.jsx'
import GettingStarted from './components/GettingStarted.jsx'
import StarterCrops from './components/StarterCrops.jsx'
import Tips from './components/Tips.jsx'
import Fertilizers from './components/Fertilizers.jsx'
import HealthyFood from './components/HealthyFood.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyOrganic />
        <GettingStarted />
        <StarterCrops />
        <Tips />
        <Fertilizers />
        <HealthyFood />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
