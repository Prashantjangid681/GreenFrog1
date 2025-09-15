import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import image from '../Images/image 1.png'

const Page1 = () => {
  return (
    <div style={{backgroundImage: `url(${image})`}}
    className={`min-h-screen relative w-full text-white bg-cover  `}>
        <div className="masker bg-black/50 absolute h-full w-full flex flex-col items-start justify-center px-10 ">
        <div className="p-5 ">
            <h2 className='text-3xl leading-15 font-[boldonse]'>
                <span className='text-[#75B317]'> Over </span> 40,000+ <span className='text-[#75B317]'> House </span> Cleaning <br /> Services <span className='text-[#75B317]'> Successfully Completed <br /> by</span> greenFrog
            </h2>
            <h4 className='mt-4  text-lg'>
                professional cleaning services for offices, homes, and commercial <br /> spaces – done right, every time.
            </h4>

            <button className='rounded-full px-4 py-2 bg-[#75B317] text-white flex items-center gap-2 mt-5'>
              <h3>
               Our Services
               </h3>
               <div className="bg-white rounded-full p-2">
               <FaArrowRight className='text-[#75B317]'/>
               </div>
            </button>
            
        </div>
        </div>
    </div>
  )
}

export default Page1
