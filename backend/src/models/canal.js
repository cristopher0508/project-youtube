import db from '../config/db.js'

const crearCanal = async(nombre, descripcion, imagen, link, suscriptores)=>{
    try{
        const query = `INSERT INTO youtube_canales(canal_nombre, canal_descripcion, canal_imagen, canal_link,
        canal_suscriptores) VALUES ($1, $2, $3, $4, $5) RETURNING *`
        const result = await db.query(query, [nombre, descripcion, imagen, link, suscriptores])
        return result.rows[0]

    }catch(error){
        return `Error al crear el canal: ${error}`
    }

}

const searchCanal = async(nombre)=>{
    try{
        const terminoQuery = `%${nombre}%`
        const query = `SELECT canal_id, canal_nombre, canal_imagen FROM youtube_canales WHERE canal_nombre ILIKE $1`
        const result = await db.query(query, [terminoQuery])
        return result.rows


    }catch(error){
        return `Hubo un error al consultar la busqueda: ${error}`
    }
}

const searchCanalWithLink = async(nombre)=>{
    try{
        const terminoQuery = `%${nombre}%`
        const query = `SELECT canal_id, canal_nombre, canal_imagen, canal_link FROM youtube_canales WHERE canal_nombre ILIKE $1`
        const result = await db.query(query, [terminoQuery])
        return result.rows



    }catch(error){
        return `Hubo un error al traer el canal con el link ${error}`
    }
}

export default {crearCanal, searchCanal, searchCanalWithLink}