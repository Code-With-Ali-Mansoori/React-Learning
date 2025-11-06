import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Login from "./components/Login.jsx";
import Home from "./components/Home.jsx";
import Profile from "./components/Profile.jsx";
// import Logout from './components/Logout.jsx';

const App = () => {
  
  return (
  <div>
  
    <Navbar/>
    <Routes>
      
      <Route path="/" element={<Home/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/profile" element={<Profile/>}/>
      {/* <Route path="/" element={<Login/>}/> */}

    </Routes> 

  </div>
  )
}

export default App
