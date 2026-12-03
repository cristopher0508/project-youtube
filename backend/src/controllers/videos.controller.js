import VideoModel from '../models/videos.js'

export const crearVideos = async(req, res)=>{
    try{
        const {titulo, descripcion, likes, vistas, compartidos, author, link} = req.body
        const newVideo = await VideoModel.crearVideos(titulo, descripcion, req.file.filename, 
            parseInt(likes), parseInt(vistas), parseInt(compartidos), link, parseInt(author)
        )
        return res.json(newVideo)

    }catch(error){
        return res.json({message: `Error el crear el video: ${error}`})
    }
}

export const traerVideos = async(req, res)=>{
    try{
        const videos = await VideoModel.traerVideos()
        return res.json(videos)

    }catch(error){
        return res.json({message: `Hubo un error al traer videos : ${error}`})
    }
}

