import React from 'react'
import image3 from '../Images/image 3.png'
import { PiBroomBold } from "react-icons/pi";
import  image1  from '../Images/image 8.png';

const Tips = () => {
  return (
    <div className='min-h-screen w-full p-10 text-white'>

      <div className='relative '>
        <div className="rounded-4xl overflow-hidden">
        <img className='w-full object-cover object-center' src={image3} alt="" />
        </div>

        <div className="absolute h-full w-full top-0 left-0 p-15 bg-black/40 rounded-4xl overflow-hidden ">

            <div className="h-full w-full flex justify-between   ">

            

            <div className='flex gap-1 w-[40%]'>
                <PiBroomBold className='rotate-30 text-xl text-[#75B317]'/>
                <h4 className=''>Our Deliverables</h4>
            </div>

            <div className=" w-[60%] "> 

                <div className="w-full">
                    <h2 className='text-[#75B317] text-4xl font-bold'>Cleaning <span className='text-black'> Tips From </span> GreenFrog</h2>
                </div>

                <div className="bg-white text-zinc-700 w-[55%] px-4 py-2 flex items-center justify-center rounded-full gap-5 mt-15">
                    <div className="p-3 px-5 bg-[#75B317] rounded-full">
                        <h3 className='text-3xl font-bold'>1</h3>
                    </div>
                    <h3 className='text-xl font-bold flex items-center gap-2'>Clean House Schedule: Your Guide to a Tidier Life</h3>
                </div>

                <div className=" w-full flex justify-end">
                <div className="bg-white text-zinc-700 w-[55%] px-4 py-2 flex items-center justify-center rounded-full gap-5 mt-15">
                    <div className="p-3 px-5 bg-[#75B317] rounded-full">
                        <h3 className='text-3xl font-bold'>2</h3>
                    </div>
                    <h3 className='text-xl font-bold flex items-center gap-2'>Clean House Schedule: Your Guide to a Tidier Life</h3>
                </div>
                </div>
                
                <div className="bg-white text-zinc-700 w-[55%] px-4 py-2 flex items-center justify-center rounded-full gap-5 mt-15">
                    <div className="p-3 px-5 bg-[#75B317] rounded-full">
                        <h3 className='text-3xl font-bold'>3</h3>
                    </div>
                    <h3 className='text-xl font-bold flex items-center gap-2'>Clean House Schedule: Your Guide to a Tidier Life</h3>
                </div>

                <div className=" w-full flex justify-end">
                <div className="bg-white text-zinc-700 w-[55%] px-4 py-2 flex items-center justify-center rounded-full gap-5 mt-15">
                    <div className="p-3 px-5 bg-[#75B317] rounded-full">
                        <h3 className='text-3xl font-bold'>4</h3>
                    </div>
                    <h3 className='text-xl font-bold flex items-center gap-2'>Clean House Schedule: Your Guide to a Tidier Life</h3>
                </div>
                </div>

            </div>
        </div>
        </div>
      </div>

    </div>
  )
}

export default Tips
