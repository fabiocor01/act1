// vamos hacer un crud pero sin persistencia
import React, {useState} from 'react'
import logo from "../assets/logo.jpg"



const Formulario = () => {
    const [nombre,setNombre]=useState("")
    const [apellido,setApellido]=useState("")
    const [lista,setLista]=useState([])
    const [indiceEditar,setIndiceEditar]=useState(null)

    const registrar=(e)=>{
        e.preventDefault()

        if(!nombre) return alert("Falta el nombre.")
        if(!apellido) return alert("Falta el apellido.")
        if(indiceEditar !== null){
            const nuevaLista = lista.map((user, index)=>(index === indiceEditar ?{nombre, apellido}: user))
            setLista(nuevaLista)
            setIndiceEditar(null)

        } else{
             setLista([
               ...lista,
              {nombre,apellido}
            ]) 
        }       
        e.target.reset()
        setNombre('')
        setApellido('')
    }
    const eliminar=(index)=>{
       const nuevaLista = lista.filter((item, i)=>(i !== index))
       setLista(nuevaLista)

    }
    const editar =(index)=>{
         setIndiceEditar(index)  
         setNombre(lista[index].nombre)
         setApellido(lista[index].apellido)  
    }
  return (

  <div className='container-fluid'>
      <div className="card m-5 border-primary text-center">
            <div className="card-header mb-4 "><h2  className="text-danger-emphasis">Registro de Usuarios</h2></div>
            <div className="card-body">
                <div className="row">
                  <div className='col-12 col-md-4 mb-3 '>
                      <img src={logo} alt="Logo de la app" className="img-fluid"/>
                  </div>
                  <div className='col-12 col-md-8 '>
                       <form onSubmit={registrar}>
                            <input type="text"
                            placeholder='Ingrese su Nombre'
                            className='form-control mb-3' 
                            value={nombre}
                            onChange={(e)=>setNombre(e.target.value)} 
                            />
                            <input type="text"
                            placeholder='Ingrese su Apellido'
                            className='form-control mb-3'
                            value={apellido}
                            onChange={(e)=>setApellido(e.target.value)} 
                            />
                            <div className='d-grid gap-2'>
                            <button className='btn btn-primary mb-4' type='submit'>
                                {indiceEditar === null ? 'Registrar' : "Actualizar"}</button>
                            </div>
                       </form>
                       <h2 className='text-danger-emphasis'>Usuarios Registradoss</h2>
                       <ul className='list-group'>
                            {
                                
                                lista.map((user,index)=>(<li className='list-group-item' key={index}>{user.nombre} - {user.apellido}
                                <button className='btn btn-danger float-end mx-2' onClick={() => eliminar(index)}>Eliminar</button>
                                <button className='btn btn-warning float-end mx-2'onClick={() => editar(index)}>Editar   </button>
                                </li>))
                            }   
                       </ul>
                    </div>
              </div>
                
            </div>
        </div>       
 </div>
  )
}
export default Formulario