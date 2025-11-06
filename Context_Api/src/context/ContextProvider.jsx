import ContextData from './ContextCraete.js';
import {useState} from 'react';

const ContextProvider = (props) => {    

  const [theme, setTheme] = useState('Light');

  return (
    <div>
      <ContextData.Provider value={ {theme, setTheme } }>
        {props.children}
      </ContextData.Provider>
    </div>
  )
}

export default ContextProvider;