import React from 'react'
import {Routes,Route} from "react-router"
import SignUp from './pages/SignUp'

const App = () => {
  return (
    <>
    <Routes>
      <Route path="/signup" element={<SignUp/>}/>
    </Routes>
    </>
  )
}

export default App