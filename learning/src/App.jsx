import React,{lazy, Suspense, useState} from 'react';
const Home = lazy(() => import('./components/Home.jsx'));
const About = lazy(() => import('./components/About.jsx'));

const App = () => {

  const [Homeload, setHomeLoad] = useState(false);
  const [AboutLoad, setAboutLoad] = useState(false)

  const HomeLoadState = () => {
    console.log('Component is loading...');
    setHomeLoad(true);
  };

    const AboutLoadState = () => {
    console.log('Component is loading...');
    setAboutLoad(true);
  };

  return (
    <div>
      <h1>Rendering Components with Lazy Loading</h1>

      { Homeload == true ?  <Suspense fallback= {<h1>...</h1>}> <Home/> </Suspense> : null }

      <button onClick={HomeLoadState}>Load Home</button> <br /> <br />

      { AboutLoad == true ?  
      <Suspense fallback= {<h1>About...</h1>}> <About/> </Suspense> :
      null } 
      
      <button onClick={AboutLoadState}>Load About</button>
    </div>
  )
}

export default App
