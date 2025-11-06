import React from 'react'
import { useLocation, useParams} from 'react-router-dom'

const Courses = () => {

    const serchPara = useParams();
    const para2 = useLocation();
    console.log(para2);
  
  return (
    <div>
      <h2 className=" text-center text-6xl mx-auto my-auto">{serchPara.parameter} Course Page</h2>
    </div>
  )
}

export default Courses
