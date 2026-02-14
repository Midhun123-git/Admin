import React from 'react'
import Salesimg from "../assets/Sales.png"

const Sales = () => {
  return (
    <div className="w-full lg:w-[395px] flex flex-col gap-3 p-3 bg-white rounded-3xl">
      
      {/* Title */}
      <p className="text-[14px] font-medium">Sales Over Time</p>
      
      {/* Image */}
      <div className="w-full overflow-x-auto">
        <img 
          src={Salesimg} 
          alt="Sales Chart" 
          className="w-full h-auto object-contain"
        />
      </div>

    </div>
  )
}

export default Sales
