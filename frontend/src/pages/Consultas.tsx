import React, {useState} from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faUserPlus, faHouse,  faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faPaperPlane } from '@fortawesome/free-regular-svg-icons';
import axios from 'axios'
import YoutubeLogo from '../assets/logo/youtube-logo.png'
import { Link } from 'react-router-dom';
import { type VideoDeCanalConMasVistas, type VideoDeCanalConMasLikes, type VideoDeCanalConMasCompartidos,
    type CanalConMasSuscriptores,type VideoConMasLikes, type VideoConMasCompartidos, type VideoConMasVistas
 } from './TiposDatos';
import '../css/consulta.css'

interface Peticion {
    tipo: "peticion",
    peticion: string
}

interface DatosDeLaConsulta {
    tipo: number,
    datosCanal: (VideoConMasCompartidos | VideoDeCanalConMasLikes | VideoDeCanalConMasCompartidos 
         | VideoDeCanalConMasVistas | VideoConMasLikes | VideoConMasVistas | VideoConMasCompartidos
         | CanalConMasSuscriptores
    )[]
}

interface Respuesta {
    tipo: "respuesta",
    mensaje: string,
    datos: DatosDeLaConsulta
}

export const Consultas = ():React.JSX.Element =>{
    const [peticiones, setPeticiones] = useState<Peticion>({tipo: "peticion", peticion:""})
    const [conversacion, setConversacion] = useState<(Peticion | Respuesta)[]>([])
    
    const handlePeticion = (e: React.ChangeEvent<HTMLInputElement>)=>{

        const valor = e.target.value
        const peticion: Peticion = {
            tipo: "peticion",
            peticion: valor

        }
        setPeticiones(peticion)
        
        
    }

    const handleSubmit = async(e:React.FormEvent<HTMLFormElement>):Promise<void>=>{
        e.preventDefault()
        if(!peticiones || peticiones.peticion === "" || peticiones.peticion.length < 15){
            console.log("Por favor haga la consulta correctamente")
            return;

        }
        setConversacion((prevData)=>[...prevData, peticiones])
        const response = await axios.get("http://localhost:3000/api/consulta/consulta", {
            params: peticiones
        })
        setConversacion((prevData)=> [...prevData, response.data])
        console.log(response.data)


    }
    return(<>
    <div className='container-consulta'>
        <div className='menu-consulta'>
            <div className='consulta-logo-text-menu'>
                <img src={YoutubeLogo} alt="" className='logo-consulta-menu' />
                <h3 className='text-logo-menu'>
                    Youtube
                </h3>

            </div>

            <div className='content-menu-opciones'>
               <Link to={'/'} className='icon-link'> <div className='div-menu-opciones'>
                    <FontAwesomeIcon icon={faHouse} className='icon-menu'/>
                    <h4>Home</h4>
                </div>
                </Link>
                <Link to={'/crear-videos'} className='icon-link'> <div className='div-menu-opciones'>
                    <FontAwesomeIcon icon={faPlus} className='icon-menu'/>
                    <h4>Subir Video</h4>
                </div>
                </Link>
                <Link to={'/crear-canal'} className='icon-link'><div className='div-menu-opciones'>
                    <FontAwesomeIcon icon={faUserPlus} className='icon-menu'/>
                    <h4>Crear Canal</h4>
                </div>
                </Link>
                <Link to={'/consulta'} className='icon-link'><div className='div-menu-opciones'>
                    <FontAwesomeIcon icon={faMagnifyingGlass} className='icon-menu'/>
                    <h4>Consulta</h4>
                </div>
                </Link> 
            </div>

        </div>
        <div className='consulta-chat'>
            <header className='header-consulta'>
                <h3 className='text-header-consulta'>YoutubeChat</h3>
                <img src={YoutubeLogo} alt="" className='youtube-logo-header' />
            </header>
            <div className='content-consultas'>
                {conversacion.map((conversation)=>{
                    if(conversation.tipo === "peticion"){
                        return(
                        <div className='div-peticion'>
                        <span className='peticion'>
                            {conversation.peticion}
                        </span>
                        </div>
                    )

                    }
                    if(conversation.tipo == "respuesta"){
                        switch(conversation.datos.tipo){
                            case 1:
                                return (<>
                                {conversation.datos.datosCanal.map((data)=>{
                                    return(<>
                                    <div className='respuesta-content'>
                                    <p className = "respuesta-mensaje">
                                        {conversation.mensaje}
                                    </p>
                                    <div className='div-content-datos-respuestas'>
                                    {"video_imagen" in data && ( <div className="div-content-img-respuesta">
                                        <img src={`http://localhost:3000/uploads/videosImagen/${data.video_imagen}`} 
                                        alt="" className='img-respuesta'/>
                                        
                                        </div> )}
                                        <div className='div-datos-content-generales'>
                                          {"video_titulo" in data && (
                                            <h2 className='video_titulo'>
                                                {data.video_titulo}
                                            </h2>
                                          )}
                                          {"video_likes" in data &&(
                                            <span className='video_likes'>Likes:{data.video_likes}</span>
                                          )}  
                                            </div> 
                                    </div>
                                </div>
                                    </>)
                                })}
                                </>)
                                break;
                            case 2:
                                return(<>
                                    {conversation.datos.datosCanal.map((data)=>{
                                    return(<>
                                    <div className='respuesta-content'>
                                        <p className='respuesta-mensaje'>
                                            {conversation.mensaje}
                                        </p>
                                        <div className='div-content-datos-respuestas'>
                                            {"video_imagen" in data &&(
                                                <div className='div-content-img-respuesta'>
                                            <img src={`http://localhost:3000/uploads/videosImagen/${data.video_imagen}`} 
                                        alt="" className='img-respuesta'/>
                                                </div>
                                            )}
                                            <div className='div-datos-content-generales'>
                                                {"video_titulo" in data &&(
                                                    <h2 className='video_titulo'>
                                                {data.video_titulo}
                                                </h2>
                                                )}
                                                {"video_vistas" in data && (
                                                <span className='video_likes'>Vistas:{data.video_vistas}</span>

                                                )}

                                            </div>
                                        </div>
                                    </div>
                                    </>)
                                    })}
                                </>)
                                break;
                            case 3:
                                return(<>
                                {conversation.datos.datosCanal.map((data)=>{
                                    return(<>
                                    <div className = "respuesta-content">
                                        <p className='respuesta-mensaje'>
                                            {conversation.mensaje}
                                        </p>
                                        <div className='div-content-datos-respuestas'>
                                            {"canal_imagen" in data && (
                                                <div className='div-content-img-respuesta'>
                                                  <img src={`http://localhost:3000/uploads/photoCanal/${data.canal_imagen}`} 
                                        alt="" className='img-respuesta'/>  

                                                </div>
                                                
                                            )}
                                            <div className='div-datos-content-generales'>
                                                {"canal_nombre" in data && (
                                                    <h2 className='video_titulo'>
                                                {data.canal_nombre}
                                                </h2>

                                                )}
                                                {"canal_suscriptores" in data && (
                                                 <span className='video_likes'>Suscriptores:{data.canal_suscriptores}</span>

                                                )}
                                            </div>
                                        </div>

                                    </div>

                                    </>)
                                })}
                                </>)
                               break;
                            case 4:
                                return(<>
                                 {conversation.datos.datosCanal.map((data)=>{
                                    return(<>
                                    <div className='respuesta-content'>
                                        <p className='respuesta-mensaje'>
                                            {conversation.mensaje}
                                        </p>
                                        <div className='div-content-datos-respuestas'>
                                            {"video_imagen" in data &&(
                                                <div className='div-content-img-respuesta'>
                                            <img src={`http://localhost:3000/uploads/videosImagen/${data.video_imagen}`} 
                                        alt="" className='img-respuesta'/>
                                                </div>
                                            )}
                                            <div className='div-datos-content-generales'>
                                                {"video_titulo" in data &&(
                                                    <h2 className='video_titulo'>
                                                {data.video_titulo}
                                                </h2>
                                                )}
                                                {"video_compartidos" in data && (
                                                <span className='video_likes'>Compartidos:{data.video_compartidos}</span>

                                                )}

                                            </div>
                                        </div>
                                    </div>
                                    </>)
                                    })}
                                </>)
                                break;
                            case 5:
                                return(<>
                                {conversation.datos.datosCanal.map((data)=>{
                                    return(<>
                                    <div className='respuesta-tipo-video'>
                                        <p className='respuesta-mensaje'>
                                            {conversation.mensaje}
                                        </p>
                                    <div className='content-video-respuesta'>
                                        <div className='content-img-respuesta'>
                                           {"video_imagen" in data && (
                                            <img src={`http://localhost:3000/uploads/videosImagen/${data.video_imagen}`} alt="" />
                                           )} 
                                        </div>
                                        <div className='content-video-datos'>
                                            {"canal_imagen" in data &&(
                                                <img src={`http://localhost:3000/uploads/photoCanal/${data.canal_imagen}`} alt=""
                                                className='img-canal-respuesta'/>
                                            )}
                                            <div className='div-video-data'>
                                                {"video_titulo" in data && (
                                                    <h2 className='video_titulo'>
                                                        {data.video_titulo}
                                                    </h2>
                                                )}
                                                {"video_vistas" in data && (
                                                    <p className="video_entero">
                                                        Vistas: {data.video_vistas}
                                                    </p>
                                                )}

                                            </div>
                                        </div>
                                    </div>
                                    </div>
                                    </>)
                                })}
                                
                                </>)
                                break;
                            case 6:
                                return(<>
                                {conversation.datos.datosCanal.map((data)=>{
                                    return(<>
                                    <div className='respuesta-tipo-video'>
                                        <p className='respuesta-mensaje'>
                                            {conversation.mensaje}
                                        </p>
                                    <div className='content-video-respuesta'>
                                        <div className='content-img-respuesta'>
                                           {"video_imagen" in data && (
                                            <img src={`http://localhost:3000/uploads/videosImagen/${data.video_imagen}`} alt="" />
                                           )} 
                                        </div>
                                        <div className='content-video-datos'>
                                            {"canal_imagen" in data &&(
                                                <img src={`http://localhost:3000/uploads/photoCanal/${data.canal_imagen}`} alt=""
                                                className='img-canal-respuesta'/>
                                            )}
                                            <div className='div-video-data'>
                                                {"video_titulo" in data && (
                                                    <h2 className='video_titulo'>
                                                        {data.video_titulo}
                                                    </h2>
                                                )}
                                                {"video_likes" in data && (
                                                    <p className="video_entero">
                                                        Likes: {data.video_likes}
                                                    </p>
                                                )}

                                            </div>
                                        </div>
                                    </div>
                                    </div>
                                    </>)
                                })}
                                
                                </>)
                                break;
                            case 7:
                                return(<>
                                {conversation.datos.datosCanal.map((data)=>{
                                    return(<>
                                    <div className='respuesta-tipo-video'>
                                        <p className='respuesta-mensaje'>
                                            {conversation.mensaje}
                                        </p>
                                    <div className='content-video-respuesta'>
                                        <div className='content-img-respuesta'>
                                           {"video_imagen" in data && (
                                            <img src={`http://localhost:3000/uploads/videosImagen/${data.video_imagen}`} alt="" />
                                           )} 
                                        </div>
                                        <div className='content-video-datos'>
                                            {"canal_imagen" in data &&(
                                                <img src={`http://localhost:3000/uploads/photoCanal/${data.canal_imagen}`} alt=""
                                                className='img-canal-respuesta'/>
                                            )}
                                            <div className='div-video-data'>
                                                {"video_titulo" in data && (
                                                    <h2 className='video_titulo'>
                                                        {data.video_titulo}
                                                    </h2>
                                                )}
                                                {"video_compartidos" in data && (
                                                    <p className="video_entero">
                                                        Compartidos: {data.video_compartidos}
                                                    </p>
                                                )}

                                            </div>
                                        </div>
                                    </div>
                                    </div>
                                    </>)
                                })}
                                
                                </>)
                                break;

                        }
                    }
                       
                })}

            </div>
            <div className='content-input-chat'>
                
                    <form  className='div-input-consulta' onSubmit={handleSubmit}>
                    <input type="text" name='consulta' className='input-consulta'
                    placeholder='Pregunta a YoutubeChat' onChange={handlePeticion}/>

                    <button className='button-consulta'>
                        <FontAwesomeIcon icon={faPaperPlane} className='icon-button'/>
                    </button>
                    </form>
                
            </div>
        </div>

    </div>
    </>)
}