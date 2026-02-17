import React from 'react'
import Navbar from "./components/navbar"
import Hero from './components/hero'
import Services from './components/services'
import About from './components/about'
import Contact from './components/contact'
import Footer from './components/footer'
import { Toaster } from "sonner";

import './App.css'

const App = () => {
  return (
    <>
      <Hero />
      <Navbar />
      <About />
      <Services />
      <Contact />
      <Toaster richColors position="top-right" />
      <Footer />
    </>
  )
}

export default App
