import React from 'react'
import { MdArrowOutward } from "react-icons/md";
const SuperTicet = () => {
  return (
    <div className='w-full lg:w-[353px] 
    
     bg-white rounded-2xl 
     border flex flex-col gap-2 p-2'>
            <div className='flex justify-between'>
          <p className='font-medium text-[12px]'>Support Tickets</p>
          <p className='font-bold text-[#27AE60] text-[12px]'>View All</p>
            </div> 
         {/* Deatails Start */}
            <div className='flex items-center'>
  {/* Left Section Starts*/}
                    <div className='w-[40px] h-[32px] bg-[#EEF0EF]
                    rounded-[6px] flex items-center justify-center
                    '>
                         <svg width="17" height="20" viewBox="0 0 17 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.5 0C3.81 0 0 3.81 0 8.5C0 13.19 3.81 17 8.5 17H9V20C13.86 17.66 17 13 17 8.5C17 3.81 13.19 0 8.5 0ZM9.5 14.5H7.5V12.5H9.5V14.5ZM9.5 11H7.5C7.5 7.75 10.5 8 10.5 6C10.5 4.9 9.6 4 8.5 4C7.4 4 6.5 4.9 6.5 6H4.5C4.5 3.79 6.29 2 8.5 2C10.71 2 12.5 3.79 12.5 6C12.5 8.5 9.5 8.75 9.5 11Z" fill="#1E1E1E"/>
</svg>

                    </div>
  {/* Left Section Ends*/}

  {/* Middle Section Starts */}
                    <div className='flex flex-col gap-1  ml-5'>
                                    <p className='text-[#8F8F8F] text-[12px] font-medium'>#101

                                        <span className='ml-4'>2023-10-01</span>
                                    </p>
                                    <p className='text-[14px] font-medium'>John Doe / Order</p>
                    </div>
  {/* Middle Section Ends */}
  {/* Right  Section Starts */}
  <div className='w-[40px] h-[32px]  bg-[#F39C1233]
  rounded-[25px]  flex items-center justify-center  ml-30
  '>
        <MdArrowOutward />
  </div>
{/* Right  Section Starts */}
            </div>
            {/* details Sec Row */}
            <div className='flex  items-center'>
  {/* Left Section Starts*/}
                    <div className='w-[40px] h-[32px] bg-[#EEF0EF]
                    rounded-[6px] flex items-center justify-center
                    '>
                         <svg width="17" height="20" viewBox="0 0 17 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.5 0C3.81 0 0 3.81 0 8.5C0 13.19 3.81 17 8.5 17H9V20C13.86 17.66 17 13 17 8.5C17 3.81 13.19 0 8.5 0ZM9.5 14.5H7.5V12.5H9.5V14.5ZM9.5 11H7.5C7.5 7.75 10.5 8 10.5 6C10.5 4.9 9.6 4 8.5 4C7.4 4 6.5 4.9 6.5 6H4.5C4.5 3.79 6.29 2 8.5 2C10.71 2 12.5 3.79 12.5 6C12.5 8.5 9.5 8.75 9.5 11Z" fill="#1E1E1E"/>
</svg>

                    </div>
  {/* Left Section Ends*/}

  {/* Middle Section Starts */}
                    <div className='flex flex-col gap-1 ml-5'>
                                    <p className='text-[#8F8F8F] text-[12px] font-medium'>#111

                                        <span className='ml-4'>2023-10-01</span>
                                    </p>
                                    <p className='text-[14px] font-medium'>Alan john / Payment</p>
                    </div>
  {/* Middle Section Ends */}
  {/* Right  Section Starts */}
  <div className='w-[40px] h-[32px]  bg-[#F39C1233]
  rounded-[25px]  flex items-center justify-center  ml-25
  '>
        <MdArrowOutward />
  </div>
{/* Right  Section Starts */}
            </div>
              {/* details Sec Row */}
        {/* Deatails End */}
            
    </div>
  )
}

export default SuperTicet