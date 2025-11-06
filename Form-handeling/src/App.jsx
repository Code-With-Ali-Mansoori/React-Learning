import React, {useEffect, useState} from 'react'

const App = () => {

  const [count, setCount] = useState(0)
  const [data, setData] = useState([])

  useEffect(() => {
    const fetching = async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/todos/');
      const data =  await res.json();
      setData(data);
    };

    fetching()
  }, [count]);

  let RenderedData = [];

  return (
    <div>
      <h1> Mini Project with UseEffect Hooks</h1>
      <button onClick={() => { setCount(count + 1) }}> Generate Data </button>
      <h1>Count : {count}</h1>

      {
        data.filter((data) =>{
          
          if( count === data.id ){
            RenderedData.push(data);
            // console.log(RenderedData[0].id);
            // console.log(RenderedData[0].title);
            // console.log(RenderedData[0].completed);
          }
        })
      }

      {
        // console.log(RenderedData[0].id, RenderedData[0].title, RenderedData[0].completed);
        console.log(RenderedData[0])
        
      }

    </div>
  )
}

export default App
