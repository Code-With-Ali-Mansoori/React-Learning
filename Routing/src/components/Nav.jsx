import React from 'react'
import {Link} from 'react-router-dom'

const Nav = () => {
  return (
    <div>
      <div className='p-4 flex justify-between gap-4 mb-15 w-screen bg-amber-400'>
        <h1>NavBar</h1>
        <div className='flex justify-between gap-4'>
            <Link to={'/'}>Home 🏠</Link>
            <Link to={'/courses'}>Courses 📚</Link>
            <Link to={'/product'}>Products 👕</Link>
            <Link to={'/about'}>About ℹ️</Link>
        </div>
      </div>
    </div>
  )
}

export default Nav;


