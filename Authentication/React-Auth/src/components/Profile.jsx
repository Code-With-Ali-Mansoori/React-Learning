import axios from 'axios'
import React, { useState , useEffect  } from 'react';

const Profile = () => {

  const [userData, setUserData] = useState();

  const token = JSON.parse(localStorage.getItem('token'));

  useEffect(() => {

  if ( token ) {

  const header = {
    headers : { Authorization: `Bearer ${token}`}
  };

  axios.get('https://api.escuelajs.co/api/v1/auth/profile', header)
  .then((res) => setUserData(res))
  .catch((err) => console.log(err)) };

  }, []);

  return (
    <div>
      <h1> { userData && `Welcome ${userData.data.name}`}</h1>
    </div>
  )
}

export default Profile
