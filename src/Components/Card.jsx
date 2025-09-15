import React from 'react'
import image from '../Images/cleaned_image.png'
import { PiBroomBold } from "react-icons/pi";
import image2 from '../Images/Screenshot_2025-09-04_190419-removebg-preview.png'
import { PiStarFourFill } from "react-icons/pi";

const Card = () => {

  const data = ["General House Cleaning",
"Move In/Out Cleaning Service",
"Maid Services",
"Best cleaning company in san diego",
"Eco-Friendly house cleaning",
"Specialized cleaning Services",
"Window Cleaning",
"Expert and Reliable House cleaners",
"Deep Cleaning"]


  return (
    <div className='min-h-screen p-10 pb-5  w-full'>
      <div className="card bg-[#0A4845] w-full flex  gap-5 p-15 rounded-2xl ">

        <div className="text-white w-full         ">
          <div className='flex'>
            <PiBroomBold className='rotate-30 text-xl text-[#75B317]'/>
            <h4 className=''>About Cleaning Agency</h4>
          </div>

          <div className="font-[boldonse] leading-15 text-3xl  mt-10">
            <h2>Why Choose <span className='text-[#75B317]'>Green <br /> Frog</span> Cleaning?</h2>
          </div>

          <div className=" mt-10 font-semibold">
            <p>Top-Notch Cleaning Services in San Diego, <br /> Poway, La Mesa, and Carlsbad</p>
          </div>

          <div className="image w-full h-120 grow-1 shrink-1">
            <img src={image} className='w-full h-full scale-90 object-cover shrink-1' alt="" />
          </div>
        </div>

      <div className=" w-full flex flex-col gap-10 items-start justify-start ">
        {/* <div className="image w-full flex justify-end">
          <img src='https://cdn.cloudflare.steamstatic.com/error/oops.png' alt="" />
        </div> */}
        <div className="image w-full ">
          <img className='w-full object-cover' src={image2  } alt="" />
        </div>

          <div className="text-lg text-white ">
            <p>At Green Frog Cleaning, we pride ourselves on being the best house cleaner in San
            Diego, best house cleaner in Poway, best house cleaner in La Mesa, and best
            house cleaner in Carlsbad. Our commitment to excellence and customer satisfaction
            has made us the go-to San Diego cleaning service and beyond.</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-white font-semibold" >
            {data.map((item) => (

              <div className="flex gap-2 items-center ">
              <PiStarFourFill className='text-2xl text-[#75B317]'/>
              <h3 className='text-lg'>{item}</h3>
            </div>

            ))}
          </div>
      </div>
      </div>
    </div>
  )
}

export default Card
