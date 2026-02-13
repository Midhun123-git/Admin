import React from 'react'
import Comp1 from './Comp1'
import { FaDollarSign } from "react-icons/fa";
const Comp2 = () => {
    const date=[
        {
            id:"1", backbg:"#F9F9F9", day:"sun",date:"02",bg:"white",textcolor:"#8F8F8F", tc2:"#8F8F8F"
        },
        {
            id:"2",backbg:"#2ECC71", day:"Mon", date:"03", bg:"#FFFFFF",textcolor:"#FFFFFF", tc2:"#1E1E1E"
        },  
        {
            id:"3", backbg:"#F9F9F9", day:"Tue",date:"04",bg:"white",textcolor:"#8F8F8F", tc2:"#8F8F8F"
        },
        {
            id:"4", backbg:"#F9F9F9", day:"Wed",date:"05",bg:"white",textcolor:"#8F8F8F", tc2:"#8F8F8F"
        },
        {
            id:"5", backbg:"#F9F9F9", day:"Thu",date:"06",bg:"white",textcolor:"#8F8F8F", tc2:"#8F8F8F"
        },
        {
            id:"6", backbg:"#F9F9F9", day:"Fri",date:"07",bg:"white",textcolor:"#8F8F8F", tc2:"#8F8F8F"
        },
        {
            id:"7", backbg:"#F9F9F9", day:"Sat",date:"08",bg:"white",textcolor:"#8F8F8F", tc2:"#8F8F8F"
        }, 
    ]
            
    return (
    <div className='w-full  items-center lg:w-[382px]
   rounded-2xl bg-white 
    flex flex-col gap-4 p-2 border
    '>
            <div className='flex gap-2'>
            {date.map((items)=>(
                        <div className='w-[46px] h-[70px]
                        flex flex-col gap-1 rounded-4xl items-center justify-center
                        ' style={{backgroundColor:items.backbg}}>
                                <p className='
                                font-normal text-[12px]
                                ' style={{color:items.textcolor}}
                                >{items.day}</p>
                                <div className='w-[37px] 
                                h-[38px] 
                                rounded-full
                                 flex items-center justify-center 
                                'style={{color:items.tc2 ,backgroundColor:items.bg}}
                                >
                                    {items.date}
                                </div>
                        </div>
            ))}    
            
            
            </div>
   <div className='flex justify-between p-2 w-[382px]'>
                <div className='flex gap-2'>
                <FaDollarSign size={21} className='text-[#27AE60]'/>
                <p className='font-medium text-[12px]'>Total Sales</p>
                </div>

                <div className='flex gap-2 items-center'>
                   <p className='text-[#3B3B3B] text-[18px]'> ₹</p>
                   <p className='font-black text-[18px] text-[#3B3B3B]'> 90K</p>
                   <svg width="15" height="12" viewBox="0 0 15 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7.36121 0L14.7224 12H-1.00136e-05L7.36121 0Z" fill="#27AE60"/>
</svg>
<p className='text-[#27AE60] font-normal text-[14px]'>5% </p>
                </div>
   </div>
   <div className='pl-0'>
   <Comp1/>
   </div>
    
    </div>
  )
}

export default Comp2