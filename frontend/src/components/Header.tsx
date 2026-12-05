import React, {useState} from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faUserPlus, faHouse, faUser, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import axios from 'axios'
import YoutubeLogo from '../assets/logo/youtube-logo.png'
import './css_components/header.css'

interface Canal{
    canal_id: number,
    canal_imagen:string,
    canal_link: string,
    canal_nombre:string

}

export const Header = ():React.JSX.Element =>{
    const [valueInput, setValueInput] = useState<string>("")
    const [canales, setCanales] = useState<Canal[]>([])


    const traerCanal = async(e: React.ChangeEvent<HTMLInputElement>): Promise<void>=>{
        try{
            const valor = e.target.value
            setValueInput(valor)
            const response = await axios.get("http://localhost:3000/api/canal/search-canal-link", {params: {author:valor}})
            console.log(response.data)
            setCanales(response.data)

        }catch(error){
            console.log(error)
        }
    }




    return(<>
    <header className='header'>
        <div className='content-logo'>
           <img src={YoutubeLogo} alt=""  className='img-logo'/>
           <h3 className='text-logo'>Youtube</h3>
        </div>
        <div className='content-search'>
            <input type="text" className='input-search' placeholder='Buscar Canal....' onChange={traerCanal}
            value={valueInput}/>
            {valueInput && canales.length > 0 ?<div className='content-canales-link'>
                 {canales.map((canal)=>{
                    return(<>
                    <Link to={canal.canal_link} target='_blank' className='link-canal'>
                    <div className='div-canal-link'>
                        <img src={`http://localhost:3000/uploads/photoCanal/${canal.canal_imagen}`} alt="" />
                        <h3 className='canal-nombre-link'>
                            {canal.canal_nombre}
                        </h3>
                    </div>
                    </Link>
                    </>)
                })}
            </div> : ""}

        </div>
        <div className='content-menu'>
         <Link to={'/'} className='icon-link'>   <div className='icon-div'>
                <FontAwesomeIcon icon={faHouse} className='icon'/>
                <h3 className='icon-text'>Home</h3>
            </div></Link>
           <Link to={"/crear-videos"} className='icon-link'><div className='icon-div'>
                <FontAwesomeIcon icon={faPlus} className='icon'/>
                <h3 className='icon-text'>subir video</h3>
            </div></Link>
           <Link to={'/crear-canal'} className='icon-link'><div className='icon-div'>
                <FontAwesomeIcon icon={faUserPlus} className='icon'/>
                <h3 className='icon-text'>crear cuenta</h3>
            </div></Link>
            <Link to={'/consulta'} className='icon-link'><div className='icon-div'>
                <FontAwesomeIcon icon={faMagnifyingGlass} className='icon'/>
                <h3 className='icon-text'>consulta</h3>
            </div>
            </Link>
        </div>
    </header>
    </>)
}


