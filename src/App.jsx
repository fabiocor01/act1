import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Formulario from './components/Formulario'

function App() {

  return (
    <div className='container-fluid'>
    {/* los componentes la primera letra debe ser mayuscula, debemos installar esta extencion en google React Developer Tools */}
      <Formulario/>
    </div>
  )
}

export default App
