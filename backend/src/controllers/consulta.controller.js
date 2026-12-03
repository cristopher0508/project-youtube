import Consulta from '../models/consultas.js'
import db from '../config/db.js'

export const consulta = async(req, res)=>{
    const {peticion} = req.query
    console.log(peticion)
    const coincidenciasParaUsuario = ['views', 'visualizaciones', "vistas", 'suscriptores', 'likes', 'me gustas',
        'compartidos'
    ]
    const coincidenciasGenerales = ["mas suscriptores", "mas likes", "mas me gustas", "mas vistas", "mas views",
        "mas compartidos"
    ]
    let mensaje;
    let datosCanal;
    let respuesta;
    const canales = (await db.query("SELECT canal_nombre FROM youtube_canales;")).rows.map((canal)=>canal.canal_nombre)
    const canalEncontrado = canales.find((canal)=>peticion.toLowerCase().includes(canal.toLowerCase()))
    const coincidenciaEncontrada = coincidenciasParaUsuario.find((coincidencia)=>peticion.toLowerCase().includes(
        coincidencia.toLocaleLowerCase()
    ))
    const coincidenciaGeneralEncontrada = coincidenciasGenerales.find((coincidencia)=>peticion.toLowerCase().includes(
        coincidencia.toLowerCase()))
        
    if(canalEncontrado && coincidenciaEncontrada){
        console.log(`Usuario encontrado: ${canalEncontrado} y coincidencia encontrada: ${coincidenciaEncontrada}`)
        if(coincidenciaEncontrada == "vistas"
           || coincidenciaEncontrada == "views" || coincidenciaEncontrada == "visualizaciones" 
        ){
            
            datosCanal = await Consulta.traerVideosDeCanalConMasViews(canalEncontrado)
            mensaje = `Segun tu peticion y lo que he podido analizar de los datos que tengo en la base
            el canal: ${canalEncontrado} su video con mas ${coincidenciaEncontrada} es :`
            console.log(datosCanal)
            respuesta = {
                tipo: "respuesta",
                mensaje: mensaje,
                datos: {tipo:5, datosCanal}
            }
            return res.json(respuesta)

            
        }
        else if(coincidenciaEncontrada == "likes" || coincidenciaEncontrada == "me gustas"){
            datosCanal = await Consulta.traerVideoDeCanalConMasLikes(canalEncontrado)
            mensaje = `Segun tu peticion y lo que he podido analizar de los datos que tengo en la base
            el canal: ${canalEncontrado} su video con mas ${coincidenciaEncontrada} es :`
            respuesta = {
                tipo: "respuesta",
                mensaje: mensaje,
                datos: {tipo:6, datosCanal}
            }
            return res.json(respuesta)
        }
        else if(coincidenciaEncontrada == "compartidos"){
            datosCanal = await Consulta.traerVideosDeCanalConMasCompartidos(canalEncontrado)
            mensaje = `Segun tu peticion y lo que he podido analizar de los datos que tengo en la base
            el canal: ${canalEncontrado} su video con mas ${coincidenciaEncontrada} es :`
            respuesta = {
                tipo: "respuesta",
                mensaje: mensaje,
                datos: {tipo:7, datosCanal}
            }
            return res.json(respuesta)

        }


    }else{
    
    if(coincidenciaGeneralEncontrada){
        if(coincidenciaGeneralEncontrada == "mas likes"
            || coincidenciaGeneralEncontrada == "mas gustas"
        ){
            datosCanal = await Consulta.traerVideoConMasLikes()
            mensaje = `Bien , segun la consulta que me diste a investigar  el video con mas likes
             es:`
            respuesta = {
                tipo: "respuesta",
                mensaje: mensaje,
                datos : {
                    tipo:1,
                    datosCanal
                }
            }
            return res.json(respuesta)
        }else if(coincidenciaGeneralEncontrada == "mas vistas"){
                datosCanal = await Consulta.traerVideoConMasVistas()
            mensaje = `Bien , segun la consulta que me diste a investigar  el video con mas vistas
             es:`
            respuesta = {
                tipo: "respuesta",
                mensaje: mensaje,
                datos : {
                    tipo:2,
                    datosCanal
                }
            }
            return res.json(respuesta)


        }else if(coincidenciaGeneralEncontrada == "mas suscriptores"){
            datosCanal = await Consulta.traerCanalMasSuscriptores()
            mensaje = `Bien , segun la consulta que me diste a investigar  el canal con mas suscriptores
             es:`
            respuesta = {
                tipo: "respuesta",
                mensaje: mensaje,
                datos : {
                    tipo:3,
                    datosCanal
                }
            }
            return res.json(respuesta)

        }else if(coincidenciaGeneralEncontrada == "mas compartidos"){
             datosCanal = await Consulta.traerVideoConMasCompartidos()
            mensaje = `Bien , segun la consulta que me diste a investigar  el video  mas compartidos
             es:`
            respuesta = {
                tipo: "respuesta",
                mensaje: mensaje,
                datos : {
                    tipo:4,
                    datosCanal
                }
            }
            return res.json(respuesta)

        }

    }
}


    


}