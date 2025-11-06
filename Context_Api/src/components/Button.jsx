import Context from '../context/ContextCraete.js';
import React, {useContext} from "react";

const Button = () => {

  const {setTheme} = useContext(Context)

   function ChangeTheme() {
       setTheme("Dark");
   }; 

  return (
    <div>
      <button onClick={ChangeTheme}>Change Theme</button>
    </div>
  )
}

export default Button
