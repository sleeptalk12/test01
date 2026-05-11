import { useState } from 'react'
import { MainDesign } from './pages/MainDesign.jsx'
import { StyleGuide } from './pages/StyleGuide.jsx'

export default function App() {
  const [view, setView] = useState('home')

  return view === 'guide' ? (
    <StyleGuide onBackHome={() => setView('home')} />
  ) : (
    <MainDesign onOpenGuide={() => setView('guide')} />
  )
}
