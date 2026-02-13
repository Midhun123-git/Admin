import React from 'react'
import { MdArrowOutward } from "react-icons/md";
import { TiTick } from "react-icons/ti";
const GeneralReport = () => {
    const pay=[
        {id:"1",title:"PayeMent Reports",selected:true},
        {id:"2",title:"Order Reports",selected:false},
        {id:"3",title:"Inventory Reports",selected:false},
        {id:"4",title:"Customer Reports",selected:false},
        {id:"5",title:"Delivery Reports",selected:false},
        {id:"6",title:"Promotion Reports",selected:false},
       
    ]
  return (
    <div className='w-full  lg:w-[353px] p-3  rounded-[12px]
    border bg-white flex flex-col gap-3
    '>
            <div className='flex justify-between p-3'>
                    <p className='font-medium text-[12px]'>GENERATE REPORTS</p>
                    <MdArrowOutward size={20} className='text-[#F39C12]'/>
            </div>
            <p className='font-medium text-[14px] pl-3'>Select Report Type</p>
            {pay.map((items)=>(
                         <div className='flex justify-between  pl-3 items-center'>
                         <p className='font-normal text-[14px]'>{items.title}</p>
                        
                                    <div className='w-[16px] h-[16px] flex items-center justify-center 
                                    bg-[#27AE6040] rounded-[2px] mr-3
                                    '> 
                                             {items.selected && <TiTick />}
                                    </div>
                        
                         
                 </div>
            ))}

            <div className='flex gap-2 p-3'>
                <button className='w-[155px] h-[32px] bg-white 
                border border-[#F39C12]  rounded-[6px] text-[#F39C12]
                font-semibold text-[14px] 
                cursor-pointer
                '>
                    Share
                </button>
                <button className='w-[155px] h-[32px] bg-[#F39C12]
                border border-[#F39C12]  rounded-[6px] text-white
                font-semibold text-[14px] 
                cursor-pointer
                '>
                  Download
                </button>
            </div>
           
          
            
    </div>
  )
}

export default GeneralReport