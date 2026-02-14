import React from 'react'
import Salesimg from "../assets/Sales.png"
const Sales = () => {
  return (
    <div className='w-[395px]  flex flex-col 
    gap-3 p-3 bg-white rounded-3xl
    '>

        <p>Sales Over Time</p>
        <img src={Salesimg} alt="" />
    </div>
  )
}

export default Sales