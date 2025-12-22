import React from "react";
import './footer.css';
function FooterBlock({ image, title, text }) {
  return (
    <footer id="footer" className="footer">
         <p>© 2025 Все права защищены, ИНН 123456789012, ОГРНИП 321654987000123, адрес: г. Москва, ул. Примерная, д. 10, ИП Иванова Мария Павловна</p>   
    </footer>
  );
}


export default FooterBlock;