import React from 'react';
import Logo from "../navbar/logo.jsx";
import NavBtn from '../navbar/navBtn.jsx';

const Navbar = () => {
  return (
    <div className='w-screen h-fit p-4 flex justify-between align-middle mt-2'>
        <Logo/>
        <NavBtn/>
    </div> 
  )
}

export default Navbar
