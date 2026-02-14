
import Dashboard from '../Components/Dashboard'
import Header from '../Components/Header'
import Comp2 from '../Components/Comp2'
import OrderStatus from '../Components/OrderStatus'
import Sales from '../Components/Sales'
import DeliveryAgent from '../Components/DeliveryAgent'
import GeneralReport from '../Components/GeneralReport'
import SuperTicet from '../Components/SuperTicet'
import Inventory from '../Components/Inventory'
import Buttons from '../Components/Buttons'
import Order from '../Components/Order'
const Fullpage = () => {
  return (
    <div className='min-h-screen w-full bg-gray-100 flex flex-col lg:flex-row overflow-x-hidden'>
   <div className='z-14'>
   <Dashboard />
  
   </div>
  
    <div className='flex-1 lg:ml-[250px] p-4 flex flex-col gap-4'>
  
      <div className='fixed top-0 left-0 right-0 lg:left-[250px] bg-gray-100 z-10 p-9'>
        <Header />
      </div>
  
        

        {/* ===== TOP SECTION ===== */}
        <div className='flex flex-col lg:flex-row gap-4 mt-55 lg:mt-30'>

          {/* Column 1 */}
          <div className='flex flex-col gap-9 w-full'>
            <Comp2 />
            <div className='mt-10'>
            <OrderStatus />
            </div>
            
          </div>

          {/* Column 2 */}
          <div className='flex flex-col gap-4 w-full'>
            <Sales />
            <DeliveryAgent />
          </div>

          {/* Column 3 */}
          <div className='flex flex-col gap-4 w-full'>
            <GeneralReport />
            <div className='mt-10'>
            <SuperTicet />
            </div>
          
          </div>

        </div>

        {/* ===== BOTTOM SECTION ===== */}
        <div className='flex flex-col lg:flex-row gap-4'>

          {/* Inventory */}
          <div className='w-full'>
            <Inventory />
          </div>

          {/* Buttons + Orders */}
          <div className='flex flex-col gap-4 w-full'>
            <Buttons />
            <Order />
          </div>

        </div>

      </div>

    </div>
  )
}

export default Fullpage

