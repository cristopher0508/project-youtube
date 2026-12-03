import React, {useState} from 'react'
import axios from 'axios'
import YoutubeLogo from '../assets/logo/youtube-logo.png'
import '../css/crearcanal.css'
import { Header } from '../components/Header'
import { useNavigate } from 'react-router-dom'


interface Datos {
  nombre: string,
  descripcion: string,
  link: string,
  suscriptores: string,
  imagen? : File | null
  

}

export const CreateCanal = ():React.JSX.Element=>{
    const [data, setData] = useState<Datos>({
      nombre: "",
      descripcion:"",
      link: "",
      suscriptores:""

    })

    const navigate = useNavigate()

    const handleChangeInput = (e:React.ChangeEvent<HTMLInputElement> |React.ChangeEvent<HTMLTextAreaElement>)=>{
      setData((prev)=>({
        ...prev,
        [e.target.name]:e.target.value
      }))

    }

    const handleChangeFile = (e: React.ChangeEvent<HTMLInputElement>)=>{
       const files = e.target.files?.[0]??null
       setData((prev)=>({
        ...prev,
        imagen: files
       }))
    }

    const handleSubmit = async(e:React.FormEvent<HTMLFormElement>): Promise<void>=>{
      e.preventDefault()
      try{
        const form = new FormData()

        form.append("nombre", data.nombre.trim())
        form.append("descripcion", data.descripcion.trim())
        form.append("link", data.link.trim())
        form.append("suscriptores", data.suscriptores.trim())
        if(data.imagen){
          form.append("imagen", data.imagen)
        }
        const response = await axios.post("http://localhost:3000/api/canal/crear-canal", form, 
          {headers:{'Content-Type': 'multipart/form-data'}}
        )
        console.log(response.data)
        navigate("/crear-videos") 

      }catch(error){
        console.log(error)
      }

    }
    return(<>
   <Header />
    <div className='form-container'>
      <form className='form-canal' onSubmit={handleSubmit}>
        <img src={YoutubeLogo} alt="" className='form-logo' />
        <h2 className='text-form'>Registra tu Canal de Youtube</h2>
        <div className='content-campos'>
            <label className='label-form-canal'>Nombre del Canal:</label>
            <input type="text" name='nombre' className='input-form-canal' onChange={handleChangeInput}/>
            <label className='label-form-canal'>Descripcion del Canal:</label>
            <textarea name="descripcion" id="" className='descripcion-form-canal' onChange={handleChangeInput}></textarea>
            <label className='label-form-canal'>Link del Canal:</label>

            <input type="text" name='link' className='input-form-canal' onChange={handleChangeInput}/>
            <label className='label-form-canal'>Suscriptores:</label>
            <input type="number" name="suscriptores" id="" className='input-form-canal' onChange={handleChangeInput} />
            <label className='label-form-canal'>Foto del Canal:</label>
            <input type="file" name="imagen" id="" onChange={handleChangeFile} />
            <button type='submit' className='button-form-canal'>Registrar Canal</button>
            
        </div>
      </form>

    </div>
    
    </>)
}