import React from 'react'
import Navbar from './componets/Navbar'
import Home from './componets/Home'
import Features from './componets/Features'
import Pricing from './componets/Pricing'
import Testimonals from './componets/Testimonals'
import Footer from './componets/Footer'



const App = () => {
  return (
    <div className='min-h-screen bg-slate-950 overflow-hidden text-white'>
      <Navbar/>
      <Home/>
      <Features/>
      <Pricing/>
      <Testimonals/>
      <Footer/>
    </div>
  )
}

export default App
