import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {

  const [userData, setUserData] = useState([]);
  const [logged, setLogged] = useState(false);

  const navigate = useNavigate();

  const HandleInput = (e) => {

    const Data = e.target.value;
    const field = e.target.name;
  
    setUserData({...userData, [field] : Data});  
  };

  const formSubmit = (e) => {
    e.preventDefault();
    
    axios.post('https://api.escuelajs.co/api/v1/auth/login', userData)

    .then((res) => {
      const token = res.data.access_token;
      localStorage.setItem('token', JSON.stringify(token));

      setLogged(true);
      console.log(logged);  
    })

    .catch((err) => console.log(err));

    alert("You are Logined!");

    if (logged == true) {
      navigate('/profile');

    } else {
      navigate('/login');
    }
    
  };

  return (
    <div>
      <h2>Login Page</h2>
      <form onSubmit={formSubmit} id='Login-form' action="">
        <div>
          <label>E-mail :
            <input onChange={HandleInput} name='email' type="email" placeholder='www.xyz@gmail.com'/>
        </label>
        </div> <br />

        <div>
          <label>Password :
            <input onChange={HandleInput} name='password' placeholder='password'/>
        </label>
        </div> <br />

        <button>Login</button> 
      </form>
    </div>
  )
};

export default Login;