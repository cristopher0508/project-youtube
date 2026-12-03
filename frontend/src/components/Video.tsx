import React from 'react'
import './css_components/video.css'
import { type VideosDatos } from '../pages/Home'
import  './css_components/video.css'
import { Link } from 'react-router-dom'

interface VideosProps {
    props: VideosDatos
}

export const Video = ({props}: VideosProps)=>{
    return(<>
    <Link to={props.video_link} className='video-link' target='_blank'><div className='content-video'>
        <div className='img-content-video'>
            <img src={`http://localhost:3000/uploads/videosImagen/${props.video_imagen}`} alt="" />
        </div>
        <div className='content-video-info'>
            <img src={`http://localhost:3000/uploads/photoCanal/${props.canal_imagen}`} alt="" />
            <div className='content-info-video'>
                <h4 className='video-titulo'>{props.video_titulo}</h4>
                <div className='content-nombre-vistas'>
                    <p className='canal-nombre'>{props.canal_nombre}</p>
                    <span className='video-vistas'>{props.video_vistas} views</span>
                </div>
            </div>
        </div>

    </div></Link>
    </>)
}