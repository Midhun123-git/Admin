import React from 'react'
import { FaPlus } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import Profile from "../assets/Profile.jpg"

const Header = () => {
  return (

    <div className="w-full ">

      {/* ===== DESKTOP ===== */}
      <div className="hidden lg:flex items-center justify-between w-full">

        {/* LEFT */}
        <div className='flex gap-3'>

          <div className='flex gap-2 w-[117px] h-[40px]
          rounded-3xl  p-2 items-center bg-white'>
            <div className='rounded-full flex items-center justify-center
            bg-[#FDF8E2] w-[32px] h-[32px]'>
              <FaPlus size={14} className='text-[#F39C12]' />
            </div>
            <p className='font-medium text-[10px]'>Add Product</p>
          </div>

          <div className='flex gap-2  bg-white  h-[40px]
          rounded-3xl  p-2 items-center'>
            <div className='rounded-full flex items-center justify-center
            bg-[#FDF8E2] w-[32px] h-[32px]'>
             <svg width="15" height="10" viewBox="0 0 15 10" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.14291 7.14286C1.75005 7.14286 1.42862 7.46429 1.42862 7.85714C1.42862 8.25 1.75005 8.57143 2.14291 8.57143C2.53577 8.57143 2.85719 8.25 2.85719 7.85714C2.85719 7.46429 2.53577 7.14286 2.14291 7.14286ZM2.14291 5.71429C3.32862 5.71429 4.28577 6.67143 4.28577 7.85714C4.28577 9.04286 3.32862 10 2.14291 10C0.957195 10 5.14984e-05 9.04286 5.14984e-05 7.85714C5.14984e-05 6.67143 0.957195 5.71429 2.14291 5.71429ZM8.57148 0.714286H12.1429V2.14286H8.57148V0.714286ZM3.57148 0H5.71434V1.42857H3.57148V3.32143L6.07148 6.42857H8.57148V2.85714H11.4286C13.0072 2.85714 14.2858 4.13571 14.2858 5.71429V7.85714H12.8572C12.8572 9.04286 11.9001 10 10.7143 10C9.52862 10 8.57148 9.04286 8.57148 7.85714H5.35719L2.14291 3.82143V1.42857C2.14291 1.04969 2.29342 0.686328 2.56133 0.418419C2.82924 0.15051 3.1926 0 3.57148 0ZM10.7143 8.57143C11.1072 8.57143 11.4286 8.25 11.4286 7.85714H10.0001C10.0001 8.25 10.3215 8.57143 10.7143 8.57143Z" fill="#F39C12"/>
</svg>

            </div>
            <p className='font-medium text-[10px]'>Assign Delivery</p>
          </div>

        </div>

        {/* CENTER SEARCH */}
        <div className="flex justify-center flex-1">
          <div className="relative w-[505px]">

            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="Search"
              className="w-full h-[40px] pl-12 pr-4 rounded-3xl 
                         focus:outline-none  bg-white"
            />

          </div>
        </div>

        {/* RIGHT */}
        <div className='flex gap-2 items-center'>

          <div className='w-[44px] h-[44px]   bg-white
          flex rounded-full items-center justify-center '>
            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 15.971C0 17.5681 1.22131 18.7894 2.81841 18.7894H15.971C17.5681 18.7894 18.7894 17.5681 18.7894 15.971V8.45524H0V15.971ZM15.971 1.87894H14.0921V0.939471C14.0921 0.375789 13.7163 0 13.1526 0C12.5889 0 12.2131 0.375789 12.2131 0.939471V1.87894H6.5763V0.939471C6.5763 0.375789 6.20051 0 5.63683 0C5.07315 0 4.69736 0.375789 4.69736 0.939471V1.87894H2.81841C1.22131 1.87894 0 3.10026 0 4.69736V6.5763H18.7894V4.69736C18.7894 3.10026 17.5681 1.87894 15.971 1.87894Z" fill="#3B3B3B"/>
</svg>

          </div>

          <div className='w-[44px] h-[44px] bg-white
          flex rounded-full items-center justify-center '>
            <svg width="22" height="23" viewBox="0 0 22 23" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.0335881 14.6551C-0.204846 16.2549 0.859713 17.3646 2.16271 17.9178C7.15864 20.0409 14.1102 20.0409 19.1061 17.9178C20.4091 17.3646 21.4737 16.2537 21.2352 14.6551C21.0897 13.6716 20.3654 12.8533 19.8292 12.0535C19.1274 10.9931 19.058 9.8374 19.0569 8.60715C19.058 3.85371 15.2878 0 10.6344 0C5.98102 0 2.21084 3.85371 2.21084 8.60715C2.21084 9.8374 2.14144 10.9942 1.43845 12.0535C0.90337 12.8533 0.180231 13.6716 0.0335881 14.6551Z" fill="#3B3B3B"/>
<path d="M7.14844 19.5103C7.62748 21.49 9.31982 22.9532 11.3322 22.9532C13.3457 22.9532 15.0359 21.49 15.516 19.5103" fill="#3B3B3B"/>
</svg>

          </div>

          {/* PROFILE */}
          <div className='w-[44px] h-[44px] bg-white
          flex rounded-full items-center justify-center  overflow-hidden'>
            <img
              src={Profile}
              alt="Profile"
              className='w-full h-full object-cover rounded-full'
            />
          </div>

        </div>

      </div>


   
     {/* ===== MOBILE ===== */}
<div className="lg:hidden flex flex-col gap-4">

{/* Top Row */}
<div className="flex justify-between items-start">

  {/* LEFT BUTTONS - STACKED VERTICALLY */}
  <div className='flex flex-col gap-2'>
    {/* Add Product */}
    <div className='flex gap-2 w-[117px] h-[40px]
    rounded-3xl  p-2 items-center bg-white'>
      <div className='rounded-full flex items-center justify-center
      bg-[#FDF8E2] w-[24px] h-[24px]'>
        <FaPlus size={14} className='text-[#F39C12]' />
      </div>
      <p className='font-medium text-[10px]'>Add Product</p>
    </div>

    {/* Assign Delivery */}
    <div className='flex gap-2 w-[117px] h-[40px]
    rounded-3xl  p-2 items-center bg-white'>
      <div className='rounded-full flex items-center justify-center
      bg-[#FDF8E2] w-[24px] h-[24px]'>
       <svg width="15" height="10" viewBox="0 0 15 10" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.14291 7.14286C1.75005 7.14286 1.42862 7.46429 1.42862 7.85714C1.42862 8.25 1.75005 8.57143 2.14291 8.57143C2.53577 8.57143 2.85719 8.25 2.85719 7.85714C2.85719 7.46429 2.53577 7.14286 2.14291 7.14286ZM2.14291 5.71429C3.32862 5.71429 4.28577 6.67143 4.28577 7.85714C4.28577 9.04286 3.32862 10 2.14291 10C0.957195 10 5.14984e-05 9.04286 5.14984e-05 7.85714C5.14984e-05 6.67143 0.957195 5.71429 2.14291 5.71429ZM8.57148 0.714286H12.1429V2.14286H8.57148V0.714286ZM3.57148 0H5.71434V1.42857H3.57148V3.32143L6.07148 6.42857H8.57148V2.85714H11.4286C13.0072 2.85714 14.2858 4.13571 14.2858 5.71429V7.85714H12.8572C12.8572 9.04286 11.9001 10 10.7143 10C9.52862 10 8.57148 9.04286 8.57148 7.85714H5.35719L2.14291 3.82143V1.42857C2.14291 1.04969 2.29342 0.686328 2.56133 0.418419C2.82924 0.15051 3.1926 0 3.57148 0ZM10.7143 8.57143C11.1072 8.57143 11.4286 8.25 11.4286 7.85714H10.0001C10.0001 8.25 10.3215 8.57143 10.7143 8.57143Z" fill="#F39C12"/>
</svg>
      </div>
      <p className='font-medium text-[10px]'>Assign Delivery</p>
    </div>

  </div>

  {/* RIGHT ICONS - ROW */}
  <div className='flex gap-2 items-center'>
    {/* Notification */}
    <div className='w-10 h-10 rounded-full  flex items-center justify-center'>
      <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 15.971C0 17.5681 1.22131 18.7894 2.81841 18.7894H15.971C17.5681 18.7894 18.7894 17.5681 18.7894 15.971V8.45524H0V15.971ZM15.971 1.87894H14.0921V0.939471C14.0921 0.375789 13.7163 0 13.1526 0C12.5889 0 12.2131 0.375789 12.2131 0.939471V1.87894H6.5763V0.939471C6.5763 0.375789 6.20051 0 5.63683 0C5.07315 0 4.69736 0.375789 4.69736 0.939471V1.87894H2.81841C1.22131 1.87894 0 3.10026 0 4.69736V6.5763H18.7894V4.69736C18.7894 3.10026 17.5681 1.87894 15.971 1.87894Z" fill="#3B3B3B"/>
</svg>
    </div>

    {/* Other */}
    <div className='w-10 h-10 rounded-full  flex items-center justify-center'>
      <svg width="22" height="20" viewBox="0 0 22 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.0335881 14.6551C-0.204846 16.2549 0.859713 17.3646 2.16271 17.9178C7.15864 20.0409 14.1102 20.0409 19.1061 17.9178C20.4091 17.3646 21.4737 16.2537 21.2352 14.6551C21.0897 13.6716 20.3654 12.8533 19.8292 12.0535C19.1274 10.9931 19.058 9.8374 19.0569 8.60715C19.058 3.85371 15.2878 0 10.6344 0C5.98102 0 2.21084 3.85371 2.21084 8.60715C2.21084 9.8374 2.14144 10.9942 1.43845 12.0535C0.90337 12.8533 0.180231 13.6716 0.0335881 14.6551Z" fill="#3B3B3B"/>
</svg>
    </div>

    {/* Profile */}
    <div className='w-10 h-10 rounded-full  overflow-hidden flex items-center justify-center'>
      <img
        src={Profile}
        alt="Profile"
        className='w-full h-full object-cover rounded-full'
      />
    </div>
  </div>
</div>

{/* Search Below */}
<div className="relative w-full">
  <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
  <input
    type="text"
    placeholder="Search"
    className="w-full h-[40px] pl-12 pr-4 rounded-3xl 
               focus:outline-none bg-white"
  />
</div>

</div>



    </div>
  )
}

export default Header
