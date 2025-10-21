import React from 'react'
import './App.css'
import Topbar from './components/Topbar'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
const App = () => {
  return (
    <div >
      <Topbar/>
      <Navbar/>
      <Home/>
      <Footer/>
    </div>
  )
}

export default App