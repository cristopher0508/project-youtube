import React, {useState, useEffect} from 'react'
import { Header } from '../components/Header'
import axios from 'axios'
import { Video } from '../components/Video'
import '../css/home.css'

export interface VideosDatos {
    canal_id: number,
    canal_imagen: string,
    canal_nombre: string,
    video_author: number,
    video_id: number,
    video_imagen: string,
    video_titulo: string,
    video_link:string,
    video_vistas: number

}

export const Home = ()=>{
    const [videos, setVideos] = useState<VideosDatos[]>([])
    useEffect(()=>{
        const traerVideos = async()=>{
            try{
                const response =  await axios.get("http://localhost:3000/api/video/allvideos")
                console.log(response.data)
                setVideos(response.data)

            }catch(error){
                console.log("Error al traer los videos " + error )
            }
        }

        traerVideos()
    }, [])
    return(<>
    <Header />
    <div className='container-videos-home'>
        {videos.map((video)=>{
            return(<>
            <Video props={video}/>
            </>)
        })}
    </div>

    </>)
}
