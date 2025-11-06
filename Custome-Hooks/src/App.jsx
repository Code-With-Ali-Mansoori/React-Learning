import React from 'react';
import UseFetch from './Custom/useFetch.jsx'

const App = () => {

  const {data, fetches, erorr} = UseFetch('https://picsum.photos/v2/list?page=9&limit=10');
      
    if( fetches == false ){
      return <h5>Data is Fetching...</h5>
    }

    if( erorr != null){
      return <h5>❌ Erorr{erorr}</h5>
    }
    
  return (
    <div>
      <h2>Custom Hooks Fetchind Data from API</h2>      
      {
        data.map((e) => {
          return <h5 key={e.id} >Author: {e.author}</h5>
        })
      }

    </div>
  )
}

export default App;