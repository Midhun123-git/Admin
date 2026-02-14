import React from 'react'

const Buttons = () => {
  return (
    <div className='flex flex-col lg:flex-row gap-3'>
     <button className=' rounded-2xl bg-[#27AE6040] 
     border border-[#27AE6040] cursor-pointer w-full lg:w-[200px] h-[40px] mb-2
     '>
                Recent Orders
     </button>
     <button className=' rounded-2xl
     bg-white cursor-pointer   w-full lg:w-[200px] h-[40px]
     '>
                On Time Delivery
     </button>
     <button className=' rounded-2xl bg-white
     cursor-pointer  w-full lg:w-[200px] h-[40px]
     '>
              Delivery Updates
     </button>
    </div>
  )
}

export default Buttons