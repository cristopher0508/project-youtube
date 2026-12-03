import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faUserPlus, faHouse, faUser, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import YoutubeLogo from '../assets/logo/youtube-logo.png'
import './css_components/header.css'

export const Header = ():React.JSX.Element =>{
    return(<>
    <header className='header'>
        <div className='content-logo'>
           <img src={YoutubeLogo} alt=""  className='img-logo'/>
           <h3 className='text-logo'>Youtube</h3>
        </div>
        <div className='content-search'>
            <input type="text" className='input-search' placeholder='Buscar Canal....'/>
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


