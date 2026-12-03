import db from '../config/db.js'

const crearVideos = async(titulo, descripcion, imagen, likes, vistas, compartidos, link, author)=>{
    try{
        const query = `INSERT INTO youtube_videos(video_titulo, video_descripcion, video_imagen, video_likes,
        video_vistas, video_compartidos, video_link, video_author) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *`
        const result = await db.query(query, [titulo, descripcion, imagen, likes, vistas, compartidos, link, author])
        return result.rows[0]

    }catch(error){
        return `Error al crear un video : ${error}`
    }
}


const traerVideos = async()=>{
    try{
        const query = `SELECT v.video_id, v.video_titulo, v.video_imagen, v.video_vistas, v.video_author, v.video_link,
        c.canal_id, c.canal_nombre, c.canal_imagen FROM youtube_videos v JOIN youtube_canales c ON 
        v.video_author = c.canal_id ORDER BY v.created_at ASC; `
        const result = await db.query(query)
        return result.rows


    }catch(error){
        return `Error al traer los videos: ${error}`
    }
}
export default {crearVideos, traerVideos}