import React from "react";
import { Link } from 'react-router-dom'
import './header.css';
import logo from '../../assets/imgs/logo2.png'

function HeaderBlock({ image, title, text }) {
  return (
    <header id="header" className="header">    
        <img src={logo} className="logo"></img>
        <nav>
            <ul className="pages">

              <li className="button">
                  <Link to="/">О художнице</Link>  
              </li>

              <li className="button">
                  <a href="transport.html">Обучение</a>  
              </li>

              <li className="button">
                  <a href="transport.html">Продажа работ</a>  
              </li>

              <li className="button">
                  <a href="transport.html">Аукцион работ</a>  
              </li>

            </ul>
             
        
        </nav>
        <button>консультация</button>
    </header>
  );
}


export default HeaderBlock;