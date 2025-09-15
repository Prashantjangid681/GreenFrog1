import React from 'react'
import { LuPhoneCall } from "react-icons/lu";
import { FaArrowRight } from "react-icons/fa";
import logo from '../Images/Logo 1.png'

const Navbar = () => {
  return (
    <div className='fixed top-0 left-0 w-full py-5 bg-transparent z-999 text-white '>
        <nav className='w-full  px-10 flex items-center justify-between'>

        <div className="logo text-2xl">
            <img src={logo} alt="" />
        </div>

        <ul className="Navitems flex items-center justify-between text-white gap-7 text-lg w-2xl">
            <li className='text-lg font-[roboto]  text-[#75B317] underline'>Home</li>
            <li className='text-lg font-[roboto]'>Services & Products</li>
            <li className='text-lg font-[roboto]'>Review</li>
            <li className='text-lg font-[roboto]'>Contect</li>
            <li className='text-lg font-[roboto]'>Book Now</li>
        </ul>


        <div className="flex items-center justify-between gap-5">
            <div className="flex items-center gap-2">
                <LuPhoneCall size={32} className=' '/>
                <div className="">
                    <h3 className='text-lg font-[roboto]'>Need help?</h3>
                    <h3 className='text-sm font-bold'>888-438-0000</h3>
                </div>
            </div>
            <button className='rounded-full px-4 py-2 bg-[#75B317] font-[roboto] text-white flex items-center gap-2'>
               <h3 className='font-semibold text-lg'>
                 Get A Quote!
                </h3>
                <div className="bg-white rounded-full p-2">
                <FaArrowRight className='text-green-600'/>
                </div>
            </button>
        </div>


        </nav>
    </div>
  )
}

export default Navbar
