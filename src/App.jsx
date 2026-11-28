import { Suspense, useEffect, useState } from 'react'
import Home from './Home.jsx'
import { TRAINERS } from './trainers.js'

const readHash = () => window.location.hash.replace(/^#\/?/, '')

export default function App() {
  const [route, setRoute] = useState(readHash)
  useEffect(() => {
    const onChange = () => setRoute(readHash())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const trainer = TRAINERS.find((t) => t.id === route)
  useEffect(() => {
    document.title = trainer ? trainer.title : 'Assembly Trainers'
  }, [trainer])

  if (!trainer) return <Home trainers={TRAINERS} />
  const { Component } = trainer
  return (
    <Suspense fallback={<p className="p-6 text-slate-400">Loading…</p>}>
      <Component onHome={() => { window.location.hash = '' }} />
    </Suspense>
  )
}
