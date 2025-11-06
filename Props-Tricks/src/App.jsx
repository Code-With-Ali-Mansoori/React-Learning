import React, {useState} from 'react';
import Button from "../src/components/Button.jsx"

const App = () => {

  const [count, setCount] = useState(0)

  return (
    <div>
      <h2>Count : {count}</h2>
      <Button count={count} setCount={setCount} /> 
    </div>
  )
}

export default App;