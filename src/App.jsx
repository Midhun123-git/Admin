import React from 'react'
import { Route ,Routes} from 'react-router-dom'
import Dashboard from './Components/Dashboard'
import Comp1 from './Components/Comp1'
import Comp2 from './Components/Comp2'
const App = () => {
  return (
    <Routes>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/Comp1' element={<Comp1/>}/>
      <Route path='/Comp2' element={<Comp2/>}/>
    </Routes>
  )
}

export default App