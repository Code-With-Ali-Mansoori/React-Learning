import { MoveRight } from 'lucide-react';

const Right = ({data}, key) => {

  console.log(key, data);
    
  return (

    <div className="w-2/3 p-8 flex gap-5 mt-12 overflow-x-scroll snap-x snap-mandatory space-x-4 mx-8 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">

        <div className="max-w-full rounded-4xl relative">
            <img className= " max-w-full h-full object-cover relative rounded-4xl" src="https://as2.ftcdn.net/v2/jpg/03/64/21/11/1000_F_364211147_1qgLVxv1Tcq0Ohz3FawUfrtONzz8nq3e.jpg" alt=""/>

            <div className="absolute bottom-0 left-0 p-6">
                <p className='text-black text-lg '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo, laudantium consectetur adipisicing eli.</p>

                <div className="flex justify-between align-middle mt-6 ">
                    <div className='bg-amber-600 text-amber-50 py-3 px-5 text-lg rounded-2xl'>dbwjdjbd</div>
                    <MoveRight />
                </div>

            </div>
        </div>
    </div>   
)};

export default Right;