import db from '../config/db.js'

const traerCanalMasSuscriptores = async()=>{
    try{
        const query = `SELECT canal_id, canal_nombre, canal_imagen, canal_suscriptores
         FROM youtube_canales ORDER BY canal_suscriptores DESC LIMIT 1;  `
        const result = await db.query(query)
        return result.rows

    }catch(error){
        return `Error al traer la consulta: ${error}`
    }
}

const traerVideoConMasVistas = async()=>{
    try{
        const query = `SELECT video_titulo, video_imagen, video_vistas FROM youtube_videos 
        ORDER BY video_vistas DESC LIMIT 1`
        const result = await db.query(query);
        return result.rows;

    }catch(error){
        return `Error al traer la consulta: ${error}`
    }
}

const traerVideoConMasLikes = async()=>{
    try{
        const query = `SELECT video_titulo, video_imagen, video_likes FROM youtube_videos
        ORDER BY video_likes DESC LIMIT 1`
        const result = await db.query(query);
        return result.rows

    }catch(error){
        return `Error al traer la consulta: ${error}`
    }
}

const traerVideoConMasCompartidos = async()=>{
    try{
        const query = `SELECT video_titulo, video_imagen, video_compartidos FROM youtube_videos
        ORDER BY video_compartidos DESC LIMIT 1`
        const result = await db.query(query)
        return result.rows

    }catch(error){
        return `Error al traer la consulta : ${error}`
    }
}

const traerVideoDeCanalConMasLikes = async(canal_nombre)=>{
    try{
        const query = `SELECT v.video_id, v.video_titulo, v.video_imagen, v.video_link, v.video_likes,
        c.canal_id, c.canal_nombre, c.canal_imagen FROM youtube_videos v JOIN youtube_canales c ON 
        v.video_author = c.canal_id WHERE c.canal_nombre = $1 ORDER BY v.video_likes DESC LIMIT 1`
        const result = await db.query(query, [canal_nombre])
        return result.rows

    }catch(error){
        return `Error al traer la consulta: ${error}`
    }
}

const traerVideosDeCanalConMasViews = async(canal_nombre)=>{
    try{
        const query = `SELECT v.video_id, v.video_titulo, v.video_imagen, v.video_link, v.video_vistas,
        c.canal_id, c.canal_nombre, c.canal_imagen FROM youtube_videos v JOIN youtube_canales c ON 
        v.video_author = c.canal_id WHERE c.canal_nombre = $1 ORDER BY v.video_vistas DESC LIMIT 1`
        const result = await db.query(query, [canal_nombre])
        return result.rows

    }catch(error){
        return `Error al traer la consulta: ${error}`
    }
}

const traerVideosDeCanalConMasCompartidos = async(canal_nombre)=>{
    try{
        const query = `SELECT v.video_id, v.video_titulo, v.video_imagen, v.video_link, v.video_compartidos,
        c.canal_id, c.canal_nombre, c.canal_imagen FROM youtube_videos v JOIN youtube_canales c ON 
        v.video_author = c.canal_id WHERE c.canal_nombre = $1 ORDER BY v.video_compartidos DESC LIMIT 1`
        const result = await db.query(query, [canal_nombre])
        return result.rows

    }catch(error){
        return `Error al traer la consulta: ${error}`
    }
}



export default {traerCanalMasSuscriptores, traerVideoConMasVistas, traerVideoConMasLikes, 
traerVideoConMasCompartidos, traerVideoDeCanalConMasLikes, traerVideosDeCanalConMasViews, traerVideosDeCanalConMasCompartidos}
