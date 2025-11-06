import React, {useState, useCallback} from 'react';
import Child from './Child.jsx';

const App = () => {

  const [count, setCount] = useState(0);

  const arrowww = useCallback(() => {
    console.log('Re-Rendered [Function]')
  }, []);

  console.log('Parent Rendered');
  
  return (
    <div>
      <h2>Count {count}</h2>
      <button onClick={() => setCount(count+1)}>Inc+</button> <br /><br />
      <Child props={arrowww}/>
    </div>
  )
}

export default App;

//Problem without ---> UseCallback() Hook
// 1. Every time the parent (App) re-renders:
// 2. The line creates a new function in memory.
// 3. Even though it “looks” the same, its reference is new every render.
        // const arrowww = () => {
        //   console.log('Re-Rendered [Function]')
        // };
// 4. So React compares the previous prop vs the new one:
// 5. React.memo sees the prop changed → child must re-render.
// 6. That’s why both parent and child log messages every time you click Inc+.