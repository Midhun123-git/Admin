import React from 'react'
import { FaExclamation } from "react-icons/fa";
import { TiTick } from "react-icons/ti";
const Order = () => {
    const List =[
        {id:"1" ,orgid:"#123655",name:"John Doe",price:"₹2500",bg:"#27AE60",icon:<TiTick />
            
        },
        {id:"2" ,orgid:"#123655",name:"John Doe",price:"₹3000",bg:"#F39C12",icon:<FaExclamation />},
        {id:"3" ,orgid:"#123655",name:"John Doe",price:"₹250",bg:"#11A6A1",icon:(
            <svg width="13" height="9" viewBox="0 0 13 9" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.85909 5.7277C1.51826 5.7277 1.2394 5.98545 1.2394 6.30047C1.2394 6.6155 1.51826 6.87324 1.85909 6.87324C2.19991 6.87324 2.47877 6.6155 2.47877 6.30047C2.47877 5.98545 2.19991 5.7277 1.85909 5.7277ZM1.85909 4.58216C2.88776 4.58216 3.71813 5.34967 3.71813 6.30047C3.71813 7.25127 2.88776 8.01878 1.85909 8.01878C0.830415 8.01878 4.1008e-05 7.25127 4.1008e-05 6.30047C4.1008e-05 5.34967 0.830415 4.58216 1.85909 4.58216ZM7.43622 0.57277H10.5346V1.71831H7.43622V0.57277ZM3.09845 0H4.9575V1.14554H3.09845V2.66338L5.26734 5.15493H7.43622V2.29108H9.91495C11.2844 2.29108 12.3937 3.31634 12.3937 4.58216V6.30047H11.1543C11.1543 7.25127 10.3239 8.01878 9.29527 8.01878C8.2666 8.01878 7.43622 7.25127 7.43622 6.30047H4.64765L1.85909 3.06432V1.14554C1.85909 0.841724 1.98966 0.550351 2.22209 0.335521C2.45451 0.12069 2.76975 0 3.09845 0ZM9.29527 6.87324C9.63609 6.87324 9.91495 6.6155 9.91495 6.30047H8.67559C8.67559 6.6155 8.95444 6.87324 9.29527 6.87324Z" fill="white"/>
            </svg>
            
        )},
        {id:"4" ,orgid:"#123655",name:"John Doe",price:"₹200",bg:"#E74C3C",icon:(
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M11.7749 23.5499C14.8979 23.5499 17.8929 22.3093 20.1011 20.1011C22.3093 17.8929 23.5499 14.8979 23.5499 11.7749C23.5499 8.65204 22.3093 5.65703 20.1011 3.4488C17.8929 1.24057 14.8979 0 11.7749 0C8.65204 0 5.65703 1.24057 3.4488 3.4488C1.24057 5.65703 0 8.65204 0 11.7749C0 14.8979 1.24057 17.8929 3.4488 20.1011C5.65703 22.3093 8.65204 23.5499 11.7749 23.5499ZM8.39946 6.31922C8.12045 6.05923 7.75141 5.91769 7.37009 5.92442C6.98878 5.93115 6.62496 6.08562 6.35529 6.35529C6.08562 6.62496 5.93115 6.98878 5.92442 7.37009C5.91769 7.75141 6.05923 8.12045 6.31922 8.39946L15.1504 17.2307C15.4294 17.4907 15.7985 17.6322 16.1798 17.6255C16.5611 17.6187 16.9249 17.4643 17.1946 17.1946C17.4643 16.9249 17.6187 16.5611 17.6255 16.1798C17.6322 15.7985 17.4907 15.4294 17.2307 15.1504L8.39946 6.31922Z" fill="#E74C3C"/>
            </svg>
            
            
        )},
        {id:"5" ,orgid:"#123655",name:"John Doe",price:"₹1000",bg:"#27AE60",icon:<TiTick />},
    ]
  return (
    <div className="w-full lg:w-[700px] rounded-xl p-4 bg-white">

      {/* Header */}
      <div className="grid grid-cols-4 font-semibold border-b pb-3">
        <p className='text-[16px] font-medium'>Order Id</p>
        <p className='text-[16px] font-medium'>Name</p>
        <p className='text-[16px] font-medium'>Amount</p>
        <p className='text-[16px] font-medium'>Status</p>
      </div>

      {/* Scrollable Body */}
      <div className="h-[170px] overflow-y-auto custom-scroll mt-4 space-y-4 pr-2">

{
    List.map((items)=>(
        <div  className="grid grid-cols-4 items-center">
        <p  className='text-[#3B3B3B] text-[14px]'>{items.orgid}</p>
        <p className='text-[#3B3B3B] text-[14px]'>{items.name}</p>
        <p className='text-[#3B3B3B] text-[14px]'>{items.price}</p>
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white"
        style={{backgroundColor:items.bg}}
        >
        {items.icon}
        </div>
      </div>
    ))
}
            
         
        

      </div>

    </div>
  )
}

export default Order
