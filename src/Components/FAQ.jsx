import React from 'react'
import { PiBroomBold } from "react-icons/pi"; 
import image19 from '../Images/image 19.png'  
import { FaMinus } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";

const FAQ = () => {
  return (
    <div className=' w-full min-h-screen py-10 px-10 text-white'>
      <div className='flex gap-1 text-zinc-700 items-center mb-5 '>
        <PiBroomBold className='rotate-30 text-xl text-[#75B317]'/>
        <h4 className='font-semibold text-lg'>FAQ's</h4>
      </div>
      <div className="heading text-2xl font-[boldonse] leading-10 text-black">
        <h2> <span className='text-[#75B317]'> Best House Cleaners </span> In San <br /> Diago - <span className='text-[#75B317]'> FAQs </span></h2>
      </div>

    <div className="flex w-full h-full justify-between gap-5 mt-15">
        <div className="box1  w-full object-cover min-h-full rounded-2xl overflow-hidden ">
            <img
            className='w-full h-full object-cover object-center'
            src={image19}
            alt="" />
        </div>

        <div className="box1 w-full text-black flex flex-col gap-4">
            <div className="Q1 p-4 bg-white rounded-2xl">
                <div className="flex items-center gap-5">
                <h3 className='font-[boldonse] leading-10 font-semibold'>What is included in the Green Frog Cleaning house cleaning  & sanitizing service?</h3>
                <FaMinus  size="30" className='' />
                </div>
                <p>Green Frog Cleaning offers comprehensive San Diego house cleaning services that include dusting, vacuuming, mopping, bathroom sanitization, and kitchen cleaning. We ensure that every nook and cranny of your home is spotless using eco-friendly products, making us the best house cleaner in San Diego and surrounding areas.</p>
            </div>
            <div className="Q1 p-4 bg-white rounded-2xl">
                <div className="flex items-center gap-5">
                <h3 className='font-[boldonse] font-semibold leading-7'>What are the benefits of scheduling recurring cleaning services?</h3>
                <FaPlus  size="30" className='' />
                </div>
               
            </div>
            <div className="Q1 p-4 bg-white rounded-2xl">
                <div className="flex items-center gap-5">
                <h3 className='font-[boldonse] font-semibold leading-7'>What are the benefits of scheduling recurring cleaning services?</h3>
                <FaPlus  size="30" className='' />
                </div>
               
            </div>
            <div className="Q1 p-4 bg-white rounded-2xl">
                <div className="flex items-center gap-5">
                <h3 className='font-[boldonse] font-semibold leading-7'>What are the benefits of scheduling recurring cleaning services?</h3>
                <FaPlus  size="30" className='' />
                </div>
               
            </div>
        </div>
    </div>


    </div>
  )
}

export default FAQ
