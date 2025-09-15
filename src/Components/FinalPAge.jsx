import React from 'react'
import { PiBroomBold } from "react-icons/pi";
import profileImage from '../Images/profile.png'

const FinalPAge = () => {
  return (
    <div className='min-h-screen w-full text-black px-10 py-15'>
      <div className="">
        <div className="flex gap-1 items-center">
        <PiBroomBold className='text-2xl text-[#75B317] rotate-[30deg]'/>
        <h3 className='text-zinc-700 font-semibold text-lg'>What Client's Say</h3>
        </div>

        <h2 className='text-3xl font-[boldonse] leading-15 text-[#75B317] mt-8'>
            Friendly <span className='text-black'> Professionals You <br /> Can </span> Trust
        </h2>
      </div>

    <div className="w-full grid grid-cols-3 gap-5 mt-25 ">

        <div className="card bg-white w-full p-10 relative rounded-2xl pt-30  ">
            <div className="image absolute -top-17 left-1/2 transform -translate-x-1/2">
                <img src={profileImage} alt="" />
            </div>
            <div className="flex flex-col w-full items-center">

                <p className='font-semibold text-lg text-center capitalize'>"I always look forward to welcoming the
                Maid Brigade ladies into my home. I get to
                relax and enjoy the morning, and before I
                know it, my entire home is clean and
                sparkly from top to bottom. Thank you.
                Thank you. Thank you.”</p>
                <div className="border border-zinc-500 w-full mt-10 mb-5"></div>

                <div className="w-full flex flex-col items-center mb-10 mt-5">
                    <h2 className='font-[boldonse] leading-10'>Ariana Green</h2>
                    <h3 className='text-lg '>Manager</h3>
                </div>
            </div>
        </div>
        <div className="card bg-white w-full p-10 relative  rounded-2xl pt-30  ">
            <div className="image absolute -top-17 left-1/2 transform -translate-x-1/2">
                <img src={profileImage} alt="" />
            </div>
            <div className="flex flex-col w-full items-center">

                <p className='font-semibold text-lg text-center capitalize'>"I always look forward to welcoming the
                Maid Brigade ladies into my home. I get to
                relax and enjoy the morning, and before I
                know it, my entire home is clean and
                sparkly from top to bottom. Thank you.
                Thank you. Thank you.”</p>
                <div className="border border-zinc-500 w-full mt-10 mb-5"></div>

                <div className="w-full flex flex-col items-center mb-10 mt-5">
                    <h2 className='font-[boldonse] leading-10'>Ariana Green</h2>
                    <h3 className='text-lg '>Manager</h3>
                </div>
            </div>
        </div>
        <div className="card bg-white w-full p-10 relative  rounded-2xl pt-30  ">
            <div className="image absolute -top-17 left-1/2 transform -translate-x-1/2">
                <img src={profileImage} alt="" />
            </div>
            <div className="flex flex-col w-full items-center">

                <p className='font-semibold text-lg text-center capitalize'>"I always look forward to welcoming the
                Maid Brigade ladies into my home. I get to
                relax and enjoy the morning, and before I
                know it, my entire home is clean and
                sparkly from top to bottom. Thank you.
                Thank you. Thank you.”</p>
                <div className="border border-zinc-500 w-full mt-10 mb-5"></div>

                <div className="w-full flex flex-col items-center mb-10 mt-5">
                    <h2 className='font-[boldonse] leading-10'>Ariana Green</h2>
                    <h3 className='text-lg '>Manager</h3>
                </div>
            </div>
        </div>
        


    </div>



    </div>
  )
}

export default FinalPAge
