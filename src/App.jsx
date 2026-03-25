import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Home } from './pages/home'
import { Detalhes } from './pages/detalhes'

function App() {
  const [name, setname] = useState('')

  return (
   <Routes>

      <Route path='/' element= {<Home/>}/>
      <Route path='/personagem/:nome' element={<Detalhes/>}/>

   </Routes>
  )
}

export default App
