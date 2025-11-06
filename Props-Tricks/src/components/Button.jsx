import React from 'react'

const Button = (props) => {

    const IncreaseCount = () => {
      props.setCount(props.count +1);
    };
    
  return (
    <div>
      <button onClick={IncreaseCount}>Increase Count</button>
    </div>
  )
}

export default Button;