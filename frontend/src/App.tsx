import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { CreateCanal } from './pages/CreateCanal'
import { CrearVideos } from './pages/CreateVideos'
import { Consultas } from './pages/Consultas'


function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
    <Route path='/' element={<Home />}/>
    <Route path="/crear-canal" element={<CreateCanal />}/>
    <Route path="/crear-videos" element={<CrearVideos />}/>
    <Route path='/consulta' element={<Consultas />}/>
    </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App
