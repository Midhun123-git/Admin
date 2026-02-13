import React from 'react'
import { HiOutlineUserGroup } from "react-icons/hi";
import { GoArrowUpRight } from "react-icons/go";
import { FiShoppingCart } from "react-icons/fi";
const Comp1 = () => {
    const card=[
        {
            id:"1",
            bg:"#FFFBE2",
            iconbg:"#F8EF8D",
            icon:<HiOutlineUserGroup />,
            title:"Customer",
            t2:"1k",
            svg:(
                <svg width="10" height="9" viewBox="0 0 10 9" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.88573 0L9.77144 8.46229H2.3365e-05L4.88573 0Z" fill="#00943F"/>
</svg>

            ),
            per:"5%",
             percolor:"#27AE60"
        },
        {
            id:"2",
            bg:"#F9EEFC",
            iconbg:"#E8BAF8",
            icon:<FiShoppingCart />,
            title:"Total Orders",
            t2:"800",
            svg:null,
            per:"5%",
            percolor:"#E74C3C"
        },
        {
            id:"2",
            bg:"#F9EEFC",
            iconbg:"#FF9489",
            icon:(
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.22896 12.0295C5.73098 12.0295 5.25492 11.8434 4.30341 11.4723C1.93467 10.548 0.75 10.0861 0.75 9.30835V3.87556M6.22896 12.0295C6.72693 12.0295 7.20299 11.8434 8.15451 11.4723C10.5232 10.548 11.7079 10.0861 11.7079 9.30835V3.87556M6.22896 12.0295V6.40669M0.75 3.87556C0.75 4.22128 1.23824 4.43954 2.2141 4.87549L3.99172 5.6707C5.08994 6.16136 5.63845 6.40669 6.22896 6.40669M0.75 3.87556C0.75 3.53041 1.23824 3.31215 2.2141 2.87619L3.18509 2.44193M11.7079 3.87556C11.7079 4.22128 11.2197 4.43954 10.2438 4.87549L8.4662 5.6707C7.36797 6.16136 6.81947 6.40669 6.22896 6.40669M11.7079 3.87556C11.7079 3.53041 11.2197 3.31215 10.2438 2.87619L9.27282 2.44193M2.57632 6.96841L3.79386 7.5307M5.01141 0.75L6.22896 1.87795M6.22896 1.87795L7.4465 3.00591M6.22896 1.87795L5.01141 3.00591M6.22896 1.87795L7.4465 0.75" stroke="#3B3B3B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

            ),
            title:"INVENTORY",
            t2:"25",
            svg:(
                <svg width="16" height="16" viewBox="0 0 17 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.33458 0.817647C9.2257 0.591301 9.05337 0.396094 8.83551 0.252308C8.61765 0.108522 8.36221 0.0214027 8.09572 0C7.83065 0.0226874 7.5769 0.110401 7.36057 0.254112C7.14425 0.397824 6.97317 0.592342 6.86495 0.817647L0.290037 11.3646C-0.390126 12.4522 0.16858 13.3449 1.52081 13.3449H14.6706C16.0229 13.3449 16.5816 12.4522 15.9014 11.3646L9.33458 0.817647ZM8.90543 11.0945H7.286V9.59423H8.90543V11.0945ZM8.90543 8.09396H7.286V3.59315H8.90543V8.09396Z" fill="#E74C3C"/>
</svg>

            ),
            per:null,
            percolor:"#E74C3C"
        },
    ]
  return (
    <div className=' flex gap-3'>
        {
            card.map((items)=>(
<div className='w-[113px] bg-[#FFFBE2] 
    rounded-2xl mt-5 ml-5 flex flex-col gap-3 p-2
    '
    style={{backgroundColor:items.bg}}
    >
                
                <div className='flex justify-between w-full p-2'>
                    <div  className='w-[32px]
                     h-[30px] 
                     rounded-[20px]
                     flex items-center justify-center
                     '
                     style={{backgroundColor:items.iconbg}}
                     >
                    {items.icon}
                    </div>
                    <GoArrowUpRight  className='mt-2'/>
                </div>
                <p className='text-[#3B3B3B] 
                font-normal text-[10px]
                ml-2'>{items.title}</p>

                
<div className='flex gap-1 items-center'>
  <p className='text-[#1E1E1E] text-[16px] font-bold'>
    {items.t2}
  </p>

  {/* SVG space always reserved */}
  <div className=' flex items-center justify-center'>
    {items.svg}
  </div>

  {/* Percentage space always reserved */}
  <div className='w-[30px]'>
    <p className=' text-[12px] font-medium'
    style={{color:items.percolor}}
    >
      {items.per}
    </p>
  </div>
</div>

                
            
    </div>
            ))
        }
    
    
</div>
  )
}

export default Comp1