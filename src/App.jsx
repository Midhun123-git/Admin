import React from 'react'
import { Route ,Routes} from 'react-router-dom'
import Dashboard from './Components/Dashboard'
const App = () => {
  return (
    <Routes>
      <Route path='/dashboard' element={<Dashboard/>}/>
    </Routes>
  )
}

export default App