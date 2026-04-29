import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import UseCases from './components/UseCases'
import Workflow from './components/Workflow'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Features />
        <UseCases />
        <Workflow />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

export default App
