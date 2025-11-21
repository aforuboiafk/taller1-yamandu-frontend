import { useState } from 'react'
import './App.css'
import NavBar from './components/navbar'
import { BrowserRouter, Routes, Route } from 'react-router'
import HomeContainer from './containers/HomeContainer'
import RegistroContainer from './containers/RegistroContainer'
import ListadoContainer from './containers/ListadoContainer'

function App() {

  return (
    <>
      <NavBar />
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomeContainer />} />
          <Route path='/registro' element={<RegistroContainer />} />
          <Route path='/listado' element={<ListadoContainer />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
