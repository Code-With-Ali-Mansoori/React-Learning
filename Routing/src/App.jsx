import React from 'react';
import About from './components/About.jsx';
import Product from './components/Product.jsx';
import Home from './components/Home.jsx';
import Courses from './components/Courses.jsx';
import {Routes, Route} from 'react-router-dom';
import Nav from '../src/components/Nav.jsx';
import NotFount from '../src/components/NotFount.jsx'
import Mens from './components/subpages/Mens.jsx';
import Womens from './components/subpages/Womens.jsx'
import Kids from './components/subpages/Kids.jsx';

const App = () => {
  return (
    <div>
      
      <Nav/>
      <Routes >
        <Route path="/" element={<Home />} /> 

        {/* Nested Routing */}
        <Route path="/product" element={<Product />} >   
            <Route path='men' element={<Mens />} />  
            <Route path='women' element={<Womens />} />
            <Route path='kid' element={<Kids />} />  
        </Route>

        {/* Dynamic Routing */}
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:parameter" element={<Courses />} />

        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFount />} />
      </Routes> 

    </div>
  )
}

export default App
