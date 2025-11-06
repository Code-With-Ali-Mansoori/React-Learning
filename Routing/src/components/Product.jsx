import {Link, Outlet} from 'react-router-dom';

const Product = () => {
  return (
    <div>
     <h2 className=" text-center text-6xl mx-auto my-auto"> Product Page</h2>

    {/* Nested Routing */}
     <span className='flex justify-center gap-5 mt-4 w-fit '>
        <Link to="/product/men"> Men's </Link>
        <Link to="/product/women"> Women's </Link>
        <Link to="/product/kid"> Kid's </Link>
     </span>

      <Outlet />  
    </div>
  )
}

export default Product
