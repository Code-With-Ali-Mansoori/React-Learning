import React, {memo} from 'react'

const Child = memo(({props}) => {
    console.log("Child Component rendered");
  return (
    <div>
      <button onClick={props}>Click Child Btn</button>
    </div>
  )
});

export default Child;
