import React from 'react'

const DeliveryAgent = () => {
    const deli=[
        {id:"1",text1:'Total Agents',t2:"30"},
        {id:"1",text1:'Active Agents',t2:"20"},
        {id:"1",text1:'Total Agents',t2:"95%"}
    ]
  return (
    <div className='w-[383px] h-[210px] bg-white 
    rounded-[12px] border flex flex-col gap-3 p-2 mt-2 
    '>
         <div className='flex justify-between'>
                <p className='font-medium text-[12px]'>Delivery Agents</p>
                <p className='text-[#27AE60] font-bold text-[14px]'>View all</p>
         </div>
{deli.map((items)=>(
    <div className='w-[365px]  h-[43px] bg-[#27AE6017]
         rounded-[10px] items-center p-2
         '>
                 <div className='flex justify-between'>
                                  <p className='text-[#27AE60] font-medium'>{items.text1}</p>
                                  <p>{items.t2}</p>
                 </div>
                 
         </div>
))}
         
         
    </div>
  )
}

export default DeliveryAgent