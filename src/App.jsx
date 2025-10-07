import { useState } from 'react'
import React from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import Home from './components/Home/Home.jsx'
import Contact from './components/Contact/Contact.jsx'

export default function App() {
  return (
<>
<Router>
    <Header />
    <main>
      <Routes>
        <Route path='/'element={<Home />}/>
        <Route path='/Contact' element={<Contact />}/>
      </Routes>
    </main>
    <Footer />
</Router> 
</>
  )
}


