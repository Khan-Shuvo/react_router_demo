import { useState } from 'react'
import { Route, HashRouter as Router, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './components/home/Home'
import About from './components/about/About'
import Contact from './components/contact/Contact'

function App() {


  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<Layout />}>
            <Route path='' element={<Home/>} />
            <Route path='about' element={<About/>} />
            <Route path='contact' element={<Contact/>} />
          </Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
