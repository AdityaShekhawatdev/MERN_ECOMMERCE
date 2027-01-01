import React from 'react'
import {Routes,Route} from "react-router"
import SignUp from './pages/SignUp'

const App = () => {
  return (
    <div className='bg-gray-900 h-screen w-full'>
    <Routes>
      <Route path="/signup" element={<SignUp/>}/>
    </Routes>
    </div>
  )
}

export default App