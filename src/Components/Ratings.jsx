import React from 'react'
import { PiStarFourFill } from "react-icons/pi";
import { PiBroomBold } from "react-icons/pi";
import { FaMeta } from "react-icons/fa6";
import  image1  from '../Images/image 8.png';
import  image2  from '../Images/image 9.png';
import  image3  from '../Images/image 13.png';
import  image4  from '../Images/image 14.png';


const Ratings = () => {
  return (
    <div className='w-full min-h-[50vh]  py-15'>
        <div className="text-7xl mt-10 text-zinc-700/30 font-semibold flex items-center justify-between">
                <h2 className='font-[boldonse] leading-10'>Cleaning</h2>
                <PiStarFourFill className='' />
                <h2 className='font-[boldonse] leading-10'>Sweeping</h2>
                <PiStarFourFill className='' />
                <h2 className='font-[boldonse] leading-10'>Vacuuming</h2>
              </div>

        
            <div className='flex justify-center items-center text-zinc-700 font-semibold mt-15'>
             <PiBroomBold className='rotate-30 text-xl text-[#75B317]'/>
             <h4 className=''>About Cleaning Agency</h4>
            </div>

        <div className="flex gap-15 justify-between p-10">
            <div className=" w-full text-white">

            <div className="flex justify-end">
                <div className="bg-[#76B317] w-[50%] px-5 py-4 flex items-center justify-center rounded-full gap-5 ">
                    <div className="">
                        <img src={image1} alt="" />
                    </div>
                    <h3 className='text-4xl font-bold flex items-center gap-2'>4.6 <span className='text-2xl'> (486+)</span> </h3>
                </div>
            </div>
            <div className="flex justify-start">
                <div className="bg-[#76B317] w-[50%] px-5 py-4 flex items-center justify-center rounded-full gap-5 ">
                    <div className="">
                        <img src={image2} alt="" />
                    </div>
                    <h3 className='text-4xl font-bold flex items-center gap-2'>4.6 <span className='text-2xl'> (486+)</span> </h3>
                </div>
            </div>
            <div className="flex justify-end">
                <div className="bg-[#76B317] w-[50%] px-5 py-4 flex items-center justify-center rounded-full gap-5 ">
                    <div className="">
                        <img src={image3} alt="" />
                    </div>
                    <h3 className='text-4xl font-bold flex items-center gap-2'>4.6 <span className='text-2xl'> (486+)</span> </h3>
                </div>
            </div>
            <div className="flex justify-start">
                <div className="bg-[#76B317] w-[50%] px-5 py-4 flex items-center justify-center rounded-full gap-5 ">
                    <div className="">
                        <img src={image4} alt="" />
                    </div>
                    <h3 className='text-4xl font-bold flex items-center gap-2'>4.6 <span className='text-2xl'> (486+)</span> </h3>
                </div>
            </div>
            
            </div>
            <div className="w-full text-black">
                <div className="border-zinc-800 border-b"></div>
                <div className="font-[boldonse] leading-10 text-lg border-b border-zinc-800 p-5">
                    <h2>Specialized Cleaning</h2>
                </div>
                <div className="font-[boldonse] leading-10 text-lg border-b border-zinc-800 p-5">
                    <h2>Skilled Cleaning</h2>
                </div>
                <div className="font-[boldonse] leading-10 text-lg border-b border-zinc-800 p-5">
                    <h2>Best Behavioured Staff  </h2>
                </div>
                <div className="font-[boldonse] leading-10 text-lg border-b border-zinc-800 p-5">
                    <h2>Best Cleaning In San Diego</h2>
                </div>
                <div className="font-[boldonse] leading-10 text-lg border-b border-zinc-800 p-5">
                    <h2>Best Home Cleaning in san diego</h2>
                </div>
            </div>
        </div>
        



    </div>
  )
}

export default Ratings
