import './App.css'
import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home'
import ScrollTop from './components/ScrollToTop';

import 'bootstrap/dist/css/bootstrap.min.css';


function App() {


  return (
    <ScrollTop>
    <Routes>
      <Route path='/' element={<Home/>}/>
    </Routes>
    </ScrollTop>
    
  )
}

export default App
