export interface CanalConMasSuscriptores{
    canal_id: number,
    canal_imagen:string,
    canal_nombre: string,
    canal_suscriptores: number
    
}

export interface VideoConMasLikes{
    video_titulo: string,
    video_imagen: string,
    video_likes:number
}

export interface VideoConMasVistas{
    video_imagen: string,
    video_titulo:string,
    video_vistas:number
}

export interface VideoConMasCompartidos {
    video_compartidos: number,
    video_imagen: string,
    video_titulo: string
}

export interface VideoDeCanalConMasLikes{
    canal_id: number,
    canal_imagen:string,
    canal_nombre:string,
    video_id:number,
    video_imagen:string,
    video_titulo:string,
    video_likes:number,
    video_link:string
}

export interface VideoDeCanalConMasVistas{
    canal_id: number,
    canal_imagen:string,
    canal_nombre:string,
    video_id:number,
    video_imagen:string,
    video_titulo:string,
    video_vistas:number,
    video_link:string

}

export interface VideoDeCanalConMasCompartidos {
    canal_id: number,
    canal_imagen:string,
    canal_nombre:string,
    video_id:number,
    video_imagen:string,
    video_titulo:string,
    video_compartidos:number,
    video_link:string
}