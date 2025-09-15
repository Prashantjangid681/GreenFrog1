import React from 'react'
import { PiBroomBold } from "react-icons/pi";
import { MdApartment } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";
// import { data } from 'framer-motion/client';
import { PiStarFourFill } from "react-icons/pi";
import image from '../Images/Mask group.png'
import topImage from '../Images/image 2.png'

const GridSection = () => {
  return (
    <div className='min-h-screen w-full text-black pb-10 '>

      <div className="w-full max-h-md flex items-center p-10">
        <div className="image w-full h-full">
          <img 
          className='object-cover w-full '
          src={topImage} 
          alt="" />
        </div>
        <div className="text h-full w-full flex flex-col items-start justify-between gap-5 ">
          <div className='flex items-center'>
            <PiBroomBold className='rotate-30 text-xl text-[#75B317]'/>
            <h4 className='text-zinc-800'>About Cleaning Agency</h4>
          </div>
          <div className="heading text-black">
            <h2 className='text-3xl leading-14 font-[boldonse]'>We offer a <span className='text-[#75B317]'> wide range of <br /> specialist </span>cleaning <br /> services.</h2>
          </div>
          <div className=" text-zinc-800 pr-20">
            <p className='text-sm'>We are committed to delivering exceptional cleaning services that leave your spaces sparkling clean and hygienic. Our professional team uses eco-friendly products to ensure a safe and healthy environment for you.</p>
          </div>

        </div>
      </div>

      <div className="w-full mt-10  grid grid-cols-3 gap-10 py-5 px-15">

        {[1,2,3,4,5,6].map(() => (

          
          <div  className="group  relative rounded-[40px] w-full h-auto shadow-[-6px_-6px_7px_rgba(0,0,0,0.2)] ">
          <img 
          className='w-full object-cover  ' 
          src={image}
          alt="" />
          <div className=" h-full w-full absolute top-0 left-0 px-5 py-4 ">
            <div className="flex items-center text-xl leading-10 font-[1000] gap-3">
              <div className="heading">
                <h2 className='font-[boldonse]'>
                House Cleaning & Sanitizing
                </h2>
              </div>
              <div className="icon p-5 rounded-full bg-[#c3ff69]">
                <MdApartment className='text-6xl'/>
              </div>
            </div>

            <div className="border-t border-zinc-600 py-5 my-5">
              <p>Experience top-tier house cleaning and sanitizing in <span className='font-bold'> San Diego</span>. Our professional house cleaners ensure your home is spotless and germ-free, enhancing your living environment.</p>
            </div>

          </div>
          <div className="absolute group-hover:bg-zinc-300 transition-all duration-400 group-hover:shadow-[-8px_-8px_20px_rgba(0,0,0,0.2)] bg-zinc-200 p-8 -right-2  bottom-0 rounded-full ">
            <FaArrowRight size="" className='text-2xl' />
          </div>
        </div>
        )) }
        <div className=""></div>
        <div className=""></div>

      </div>


      <div className="text-7xl mt-10 text-zinc-700/30 font-semibold flex items-center justify-between">
        <h2 className='font-[boldonse] leading-10'>Cleaning</h2>
        <PiStarFourFill className='' />
        <h2 className='font-[boldonse] leading-10'>Sweeping</h2>
        <PiStarFourFill className='' />
        <h2 className='font-[boldonse] leading-10'>Vacuuming</h2>
      </div>
      
    </div>
  )
}

export default GridSection
