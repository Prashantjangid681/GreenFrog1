import React from 'react'
import { PiBroomBold } from "react-icons/pi";
import image2 from '../Images/Screenshot_2025-09-04_190419-removebg-preview.png'
import image from '../Images/cleaned_image.png'
import { FiPhoneCall } from "react-icons/fi";
import { FaArrowRight } from "react-icons/fa";
import image3 from '../Images/image 17.png'
import image4 from '../Images/GREENFROG.png'

const Card2 = () => {
  return (
    <div className='min-h-screen p-10  w-full'>
          <div className="card h-[100vh] relative bg-[#0A4845] w-full flex justify-between  gap-5 p-10 rounded-3xl ">
    
            <div className="text-white w-full         ">
              <div className='flex'>
                <PiBroomBold className='rotate-30 text-xl text-[#75B317]'/>
                <h4 className=''>Our Deliverables</h4>
              </div>
    
              <div className="text-3xl font-[boldonse] leading-15 mt-10">
                <h2>“WE DELIVER <span className='text-[#75B317]'> BEST CLEANING SERVICES</span>”, SAYS OUR <span className='text-[#75B317]'> <br /> NUMBERS </span></h2>
              </div>
    
              <div className=" mt-10 flex items-center gap-5 ">
                <button className="bg-[#75B317] px-5 py-3 rounded-full flex items-center gap-5 font-semibold ">
                    Learn More 
                    <div className=" bg-white p-2 rounded-full">
                    <FaArrowRight className='text-[#75B317]'/>
                    </div>
                </button>
                <div className=" flex items-center gap-2 ">

                <FiPhoneCall className='text-4xl'/>
                <div className="">
                  <h4 className='capitalize '>need help</h4>
                  <h4 className='text-xl font-semibold'>888-438-1781</h4>
                </div>
                </div>
              </div>
    
              
            </div>
            <div className="h-full absolute z-2 bottom-[-25%] left-[50%] translate-x-[-50%]">
              <div className="img h-[75%]">
                <img src={image3} className='h-full' alt="" />
              </div>
            </div>
            <div className="w-full flex flex-col items-end gap-5 text-white">

    
          <div className="w-[50%] flex flex-col items-start justify-start ">            
              <h2 className='text-4xl font-bold'>40,000+</h2>
              <h3 className='font-[boldonse] leading-10'>Houses Cleaned</h3>
              <p className='text-md leading-none font-semibold'>
                  Over 40,000+ cleaned successfully <br /> with Happy Customers
              </p>
          </div>
          <div className="w-[50%] flex flex-col items-start justify-start ">            
              <h2 className='text-4xl font-bold'>40,000+</h2>
              <h3 className='font-[boldonse] leading-10'>Houses Cleaned</h3>
              <p className='text-md leading-none font-semibold'>
                  Over 40,000+ cleaned successfully <br /> with Happy Customers
              </p>
          </div>
          <div className="w-[50%] flex flex-col items-start justify-start ">            
              <h2 className='text-4xl font-bold'>40,000+</h2>
              <h3 className='font-[boldonse] leading-10'>Houses Cleaned</h3>
              <p className='text-md leading-none font-semibold'>
                  Over 40,000+ cleaned successfully <br /> with Happy Customers
              </p>
          </div>
          <div className="w-[50%] flex flex-col items-start justify-start ">            
              <h2 className='text-4xl font-bold'>40,000+</h2>
              <h3 className='font-[boldonse] leading-10'>Houses Cleaned</h3>
              <p className='text-md leading-none font-semibold'>
                  Over 40,000+ cleaned successfully <br /> with Happy Customers
              </p>
          </div>
          
          </div>
          <div className="w-full absolute bottom-0 left-0 z-1">
            <img 
            className='w-full'
            src={image4}
             alt="" />
          </div>
          </div>
        </div>
  )
}

export default Card2
