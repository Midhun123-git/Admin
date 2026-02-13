import React from 'react'
import { Route ,Routes} from 'react-router-dom'
import Dashboard from './Components/Dashboard'
import Comp1 from './Components/Comp1'
const App = () => {
  return (
    <Routes>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/Comp1' element={<Comp1/>}/>
    </Routes>
  )
}

export default App