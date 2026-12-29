import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import WhyOrganic from './components/WhyOrganic.jsx'
import GettingStarted from './components/GettingStarted.jsx'
import StarterCrops from './components/StarterCrops.jsx'
import Tips from './components/Tips.jsx'
import Fertilizers from './components/Fertilizers.jsx'
import HealthyFood from './components/HealthyFood.jsx'
import Planner from './components/Planner.jsx'
import CropCatalogue from './components/CropCatalogue.jsx'
import BedPlanner from './components/BedPlanner.jsx'
import Soil from './components/Soil.jsx'
import Pests from './components/Pests.jsx'
import Certification from './components/Certification.jsx'
import Budget from './components/Budget.jsx'
import Journal from './components/Journal.jsx'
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
        <Planner />
        <CropCatalogue />
        <BedPlanner />
        <Soil />
        <Pests />
        <Certification />
        <Budget />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
