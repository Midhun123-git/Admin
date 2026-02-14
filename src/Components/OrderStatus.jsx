import React from 'react'

const OrderStatus = () => {
  return (
    <div className='w-[396px] relative
    border rounded-[12px] flex flex-col gap-3 p-3'>
            <p className='font-medium text-[12px]'>Order Status</p>
    <div  className='flex justify-between'>
            <div className="relative w-[150px] h-[150px]">
            <div className="relative w-[150px] h-[150px]">

{/* Pie */}
<div
  className="w-full h-full rounded-full"
  style={{
    background: `
      conic-gradient(
        #6C63FF 0% 25%,
        #5BC78D 25% 55%,
        #F4B458 55% 85%,
        #F6D365 85% 95%,
        #F87171 95% 100%
      )
    `,
  }}
></div>

{/* Inner hole */}
<div className="absolute inset-[45px] bg-[#EDEDED] rounded-full"></div>

{/* 25% inside blue slice */}
<div
  className="
    absolute
    top-[22%]
    left-[78%]
    -translate-x-1/2
    -translate-y-1/2
    text-white
    text-sm
    font-semibold
  "
>
  25%
</div>

</div>


            </div>
            <svg width="87"  height="40" viewBox="0 0 87 40" className='absolute top-18 left-39' fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 0.5H47.2333V38.5905H86.3391" stroke="#6C5CE7"/>
</svg>
<div className='flex flex-col gap-2'>
   <div className='flex gap-2 items-center'>
        <div className='rounded-full w-[14px] h-[14px] bg-[#F9D96D]'>

        </div>
        <p className='text-[#8F8F8F] text-[14px] font-normal'>Pending</p>
   </div>
   <div className='flex gap-2 items-center'>
        <div className='rounded-full w-[14px] h-[14px] bg-[#F9D96D]'>

        </div>
        <p className='text-[#8F8F8F] text-[14px] font-normal'>Processing</p>
   </div>
   <div className='flex gap-2 items-center'>
        <div className='rounded-full w-[14px] h-[14px] bg-[#6C5CE7]'>

        </div>
        <p className='text-[#1E1E1E] text-[14px] font-normal'>Out Of Delivery</p>
   </div>
   <div className='flex gap-2 items-center'>
        <div className='rounded-full w-[14px] h-[14px] bg-[#79E8A8]'>

        </div>
        <p className='text-[#8F8F8F] text-[14px] font-normal'>Delivered</p>
   </div>
   <div className='flex gap-2 items-center'>
        <div className='rounded-full w-[14px] h-[14px] bg-[#FC7365]'>

        </div>
        <p className='text-[#8F8F8F] text-[14px] font-normal'>Canceled</p>
   </div>
</div>
    </div>
    </div>
  )
}

export default OrderStatus