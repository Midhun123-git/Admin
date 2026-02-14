import React from 'react'
import { Route ,Routes} from 'react-router-dom'
import Dashboard from './Components/Dashboard'
import Comp1 from './Components/Comp1'
import Comp2 from './Components/Comp2'
import DeliveryAgent from './Components/DeliveryAgent'
import GeneralReport from './Components/GeneralReport'
import SuperTicet from './Components/SuperTicet'
import Order from './Components/Order'
import Inventory from './Components/Inventory'
import OrderStatus from './Components/OrderStatus'
import Sales from './Components/Sales'
import Buttons from './Components/Buttons'
import Header from './Components/Header'
import Fullpage from './Pages/Fullpage'
const App = () => {
  return (
    <Routes>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/Comp1' element={<Comp1/>}/>
      <Route path='/Comp2' element={<Comp2/>}/>
      <Route path='/DeliveryAgent' element={<DeliveryAgent/>}/>
      <Route path='/GeneralReport' element={<GeneralReport />}/>
      <Route path='/SuperTicet' element={< SuperTicet/>}/>
      <Route path='/Order' element={<Order/>}/>
      <Route path='/Inventory' element={<Inventory/>}/>
      <Route path='/OrderStatus' element={<OrderStatus/>}/>
      <Route path='/Sales' element={<Sales/>}/>
      <Route path='/Buttons' element={<Buttons/>}/>
      <Route path='/Header' element={<Header/>}/>
      <Route path='/' element={<Fullpage/>}/>
    </Routes>
  )
}

export default App