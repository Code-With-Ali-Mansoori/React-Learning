import { Link } from "react-router-dom";
// import Logout from './Logout.jsx';

const Navbar = () => {

  const token = localStorage.getItem('token');

  const logOut = () => {
    localStorage.removeItem('token');
    alert('You are Logout succesfully!');
  };

  return (
    <>
      <nav id='Nav'>
        <Link to={'/'} className="links"> Home</Link>
        <Link to={'/profile'} className="links"> Profile</Link>

        { token
         ? <Link onClick={logOut} to={'/'} className="links logout-bt"> Logout </Link> 
         : <Link to={'/login'} className="links"> LogIn</Link>}
        
      </nav>
    </>
  )
}
 
export default Navbar;