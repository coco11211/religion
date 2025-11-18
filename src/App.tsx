import { useEffect } from 'react'
import { useReligionStore } from './store/religionStore'
import WelcomeScreen from './components/WelcomeScreen'
import MainLayout from './components/MainLayout'

function App() {
  const currentReligion = useReligionStore((state) => state.currentReligion)

  useEffect(() => {
    // Auto-save every 30 seconds
    const interval = setInterval(() => {
      if (currentReligion) {
        useReligionStore.getState().saveCurrentReligion()
      }
    }, 30000)

    return () => clearInterval(interval)
  }, [currentReligion])

  if (!currentReligion) {
    return <WelcomeScreen />
  }

  return <MainLayout />
}

export default App
