import Context from '../context/ContextCraete.js';
import React, {useContext} from "react";

const Nav2 = () => {

  const {theme} = useContext(Context)

  return (
    <div className='second'>
      <h3>Home</h3>
      <h3>Product</h3>
      <h3>About</h3>
      <h6>{theme}</h6>
    </div>
  )
}

export default Nav2
