import React, {useState} from 'react'
import axios from 'axios'
import YoutubeUploadLogo from '../assets/logo/videp-upload.png'
import '../css/crearvideos.css'
import { Header } from '../components/Header'

interface DatosCrearVideos {
    titulo: string,
    descripcion: string,
    likes: string,
    vistas: string,
    compartidos: string,
    link: string,
    imagen ?: File | null,
    author: number 
}

interface Canal {
    canal_id: number,
    canal_nombre:string,
    canal_imagen:string
}


export const CrearVideos = ():React.JSX.Element=>{
    const [dataVideo, setDataVideo] = useState<DatosCrearVideos>({
        titulo: "",
        descripcion: "",
        likes: "",
        vistas: "",
        compartidos: "",
        link: "",
        imagen: null,
        author: 0
    })

    const [canal, setCanal] = useState<Canal[]>([])
    const [inputCanal, setInputCanal] = useState<string>("")

    const handleChangeCampos = (e:React.ChangeEvent<HTMLInputElement> |React.ChangeEvent<HTMLTextAreaElement>)=>{
        setDataVideo((prevData)=>({
            ...prevData,
            [e.target.name]:e.target.value
        }))
    }

    const handleChangeFile = (e:React.ChangeEvent<HTMLInputElement>)=>{
        const files = e.target.files?.[0]??null
        setDataVideo((prevData)=>({
            ...prevData,
            imagen:files

        }))
    }

    const handleInputCanal = (canal:Canal):void =>{
        setInputCanal(canal.canal_nombre)
        setDataVideo((prevData)=>({
            ...prevData,
            author: canal.canal_id
        }))
        setCanal([])
    }

    const searchCanal = async(e:React.ChangeEvent<HTMLInputElement>):Promise<void>=>{
        try{
            const valor = e.target.value
            setInputCanal(valor)
            const response = await axios.get("http://localhost:3000/api/canal/search-canal", {params: {author: inputCanal}})
            console.log(response.data)
            setCanal(response.data)


        }catch(error){
            console.log(`hubo un error al traer el canal: ${error}`)
        }
    }

    const handleFormSubmit = async(e:React.FormEvent<HTMLFormElement>):Promise<void>=>{
        try{
            e.preventDefault()
            if(!dataVideo.titulo || !dataVideo.author || !dataVideo.link ||
                !dataVideo.compartidos || !dataVideo.imagen || !dataVideo.likes || !dataVideo.titulo
                || !dataVideo.descripcion
            ){
                console.log("Hay uno de los campos vacios")
            }
            console.log(dataVideo)
            const form = new FormData()
            form.append("titulo", dataVideo.titulo.trim())
            form.append("descripcion", dataVideo.descripcion.trim())
            form.append("likes", dataVideo.likes.trim())
            form.append("vistas", dataVideo.vistas.trim())
            form.append("compartidos", dataVideo.compartidos.trim())
            form.append("link", dataVideo.link.trim())
            if(dataVideo.imagen){
                form.append("video-imagen", dataVideo.imagen)
            }
            form.append("author", String(dataVideo.author))

            const response = await axios.post("http://localhost:3000/api/video/crear-videos", form, 
                {headers:{'Content-Type': 'multipart/form-data'}})
            console.log(response.data)

        }catch(error){
            console.log(`Hubo un error al crear el canal : ${error}`)
        }

    }


    return(<>
    <Header />
    <div className='container-crear-videos'>
        <form className='form-crear-videos' onSubmit={handleFormSubmit}>
            <img src={YoutubeUploadLogo} alt=""  className='img-form-videos'/>
            <h3 className='text-form-videos'>Sube un Video </h3>
            <div className='content-campos-videos'>
                <label className='label-form-videos'>Titulo:</label>
                <input type="text" name='titulo' className='input-form-videos'onChange={handleChangeCampos} />
                <label className='label-form-videos'>Descripcion:</label>
                <textarea name="descripcion" id="" className='textarea-form-videos'
                onChange={handleChangeCampos}></textarea>
                <label className='label-form-videos'>Likes:</label>
                <input type="number" name='likes' className='input-form-videos'onChange={handleChangeCampos} />
                <label className='label-form-videos'>Vistas:</label>
                <input type="number" name='vistas' className='input-form-videos'onChange={handleChangeCampos} />
                <label className='label-form-videos'>Compartidos:</label>
                <input type="number" name='compartidos' className='input-form-videos'onChange={handleChangeCampos} />
                <label className='label-form-videos'>Link:</label>
                <input type="text" name='link' className='input-form-videos' onChange={handleChangeCampos}/>
                <label className='label-form-videos'>Imagen:</label>
                <input type="file" name='video-imagen' accept='image/*'onChange={handleChangeFile} />
                <label className='label-form-videos'>Author:</label>
                <input type="text" name='author' className='input-form-videos' value={inputCanal}
                onChange={searchCanal}/>
                {inputCanal ? <div className='content-canales'>
                    {canal.map((cal)=>{
                        return(<>
                        <div className='canal-div' onClick={()=>handleInputCanal(cal)}>
                            <img src={`http://localhost:3000/uploads/photoCanal/${cal.canal_imagen}`} alt="" />
                            <h3 className='canal_nombre'>{cal.canal_nombre}</h3>
                        </div>
                        </>)
                    })}
                    

                </div>: ""}
                <button className='button-form-video'>Agregar Video</button>
            </div>
        </form>

    </div>
    </>)
}