import { useLayoutEffect, useRef } from 'react'
import { download } from './lib/files.js'
import { exportData, useStorageUnavailable } from './lib/storage.js'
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

function StorageWarning() {
  const unavailable = useStorageUnavailable()
  const warningRef = useRef(null)

  useLayoutEffect(() => {
    const root = document.documentElement
    if (!unavailable) {
      root.style.removeProperty('--storage-warning-height')
      return undefined
    }

    const warning = warningRef.current
    if (!warning) {
      root.style.removeProperty('--storage-warning-height')
      return undefined
    }

    const measure = () => {
      root.style.setProperty('--storage-warning-height', `${warning.getBoundingClientRect().height}px`)
    }
    measure()

    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    observer?.observe(warning)
    return () => {
      observer?.disconnect()
      root.style.removeProperty('--storage-warning-height')
    }
  }, [unavailable])

  if (!unavailable) return null

  return (
    <aside ref={warningRef} className="storage-warning" role="alert">
      <div className="container storage-warning-content">
        <p>
          Some garden data may not persist. When browser storage is unavailable, edits are kept only in this page&apos;s memory and can be lost on reload.
          The warning clears as each affected section is successfully saved again.
        </p>
        <button
          type="button"
          className="btn"
          onClick={() => download('open-farming-backup.json', exportData(), 'application/json')}
        >
          Export a backup now
        </button>
        <a href="#journal">Open backup controls</a>
      </div>
    </aside>
  )
}

function App() {
  return (
    <>
      <Header />
      <StorageWarning />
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
