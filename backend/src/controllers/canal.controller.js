import Canal from '../models/canal.js'

export const crearCanal = async(req, res)=>{
    try{
        const {nombre, descripcion, link, suscriptores} = req.body
        console.log(req.file)
        console.log(req.body)
        const result = await Canal.crearCanal(nombre, descripcion, req.file.filename, link, parseInt(suscriptores))
        return res.json({canal:result ,message: "Llegaron los datos completos"})


    }catch(error){
        return res.json({message: `Error de la peticion de crear canal : ${error}`})
    }
}

export const searchCanal = async(req, res)=>{
    try{
    const {author} = req.query
    const canal = await Canal.searchCanal(author)
    return res.json(canal)

    }catch(error){
        return res.json({message:`Hubo un error al consultar el canal: ${error}`})
    }
}

export const searchCanalWithLink = async(req, res)=>{
    try{
        const {author} = req.query
        const canal = await Canal.searchCanalWithLink(author)
        return res.json(canal)

    }catch(error){
        return res.json({message: `Error al traer el canal con link: ${error}`})
    }
}

